import Stripe from "stripe";
import type {
  CheckoutSession,
  CreateCheckoutSessionParams,
  PaymentProvider,
  PaymentStatus,
  PaymentWebhookEvent,
  RefundParams,
  RefundResult,
} from "./types";

export class StripeProvider implements PaymentProvider {
  readonly name = "stripe";
  private stripe: Stripe;
  private webhookSecret: string;

  constructor(apiKey: string, webhookSecret: string) {
    this.stripe = new Stripe(apiKey);
    this.webhookSecret = webhookSecret;
  }

  async createCheckoutSession(params: CreateCheckoutSessionParams): Promise<CheckoutSession> {
    const base: Stripe.Checkout.SessionCreateParams = {
      mode: "payment",
      ...(params.locale ? { locale: params.locale } : {}),
      customer_email: params.customerEmail,
      line_items: [
        {
          price_data: {
            currency: params.currency.toLowerCase(),
            unit_amount: params.amountCents,
            product_data: { name: params.productName },
          },
          quantity: 1,
        },
      ],
      success_url: params.successUrl,
      cancel_url: params.cancelUrl,
      metadata: { orderId: params.orderId },
    };
    const session = await this.createBranded(base, params.branding);

    if (!session.url) throw new Error("Stripe did not return a checkout URL");
    return { url: session.url, providerRef: session.id };
  }

  /**
   * branding_settings arrived in API 2025-09-30, newer than this SDK's default,
   * so that one call pins a newer version. If Stripe ever refuses it, the sale
   * matters more than the look: fall back to the plain page.
   */
  private async createBranded(base: Stripe.Checkout.SessionCreateParams, branding: CreateCheckoutSessionParams["branding"]) {
    if (branding) {
      try {
        const branded = {
          ...base,
          branding_settings: {
            display_name: branding.displayName,
            icon: { type: "url", url: branding.iconUrl },
            button_color: branding.buttonColor,
            background_color: branding.backgroundColor,
            border_style: "pill",
          },
        } as Stripe.Checkout.SessionCreateParams;
        return await this.stripe.checkout.sessions.create(branded, { apiVersion: "2025-09-30.clover" });
      } catch (error) {
        console.warn("[payments] branded checkout refused, using the default look", error);
      }
    }
    return this.stripe.checkout.sessions.create(base);
  }

  async parseWebhookEvent(rawBody: string, signature: string | null): Promise<PaymentWebhookEvent | null> {
    if (!signature) return null;
    const event = this.stripe.webhooks.constructEvent(rawBody, signature, this.webhookSecret);
    const session = event.data.object as Stripe.Checkout.Session;

    // The Stripe account is shared with other projects (e.g. REFUGIO payment
    // links), and Stripe sends their events here too. createCheckoutSession
    // always sets metadata.orderId, so a session without it isn't ours.
    // Ignore it: answering with an error counts as a failed delivery, and
    // Stripe disables an endpoint after enough of those.
    if (!session.metadata?.orderId) return null;

    if (event.type === "checkout.session.completed") return { type: "payment_completed", providerRef: session.id };
    // Fired ~24h after an unpaid session's default expiry — the real, provider-confirmed signal for an abandoned checkout.
    if (event.type === "checkout.session.expired") return { type: "payment_cancelled", providerRef: session.id };
    return null;
  }

  async refund(params: RefundParams): Promise<RefundResult> {
    try {
      const session = await this.stripe.checkout.sessions.retrieve(params.providerRef);
      const paymentIntentId = typeof session.payment_intent === "string" ? session.payment_intent : session.payment_intent?.id;
      if (!paymentIntentId) return { ok: false, reason: "Checkout session has no associated payment" };

      const refund = await this.stripe.refunds.create({
        payment_intent: paymentIntentId,
        amount: params.amountCents,
        reason: "requested_by_customer",
      });
      return { ok: true, providerRef: refund.id };
    } catch (error) {
      return { ok: false, reason: error instanceof Error ? error.message : "Unknown refund error" };
    }
  }

  async getPaymentStatus(providerRef: string): Promise<PaymentStatus> {
    try {
      const session = await this.stripe.checkout.sessions.retrieve(providerRef);
      if (session.payment_status === "paid") return "paid";
      // Zero-amount orders (test purchases, 100% discounts) complete without a charge.
      if (session.status === "complete" && session.payment_status === "no_payment_required") return "paid";
      if (session.status === "expired") return "cancelled";
      return "pending";
    } catch {
      return "unknown";
    }
  }
}
