import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@inner/db";
import { requireAdminWriter } from "@/lib/adminAuth";
import { getAssessmentConfig } from "@/lib/assessments";
import { logAdminAction } from "@/lib/auditLog";
import { getMessages } from "@/lib/i18n/messages";
import { isLang } from "@/lib/i18n/lang";
import { getPaymentProvider } from "@/lib/payments";

/**
 * Admin-only end-to-end check of delivery without spending money: a real
 * Stripe checkout for 0.00, which needs no card but fires the same webhook,
 * report generation and email as a sale. The order shows up as €0.00.
 */
export async function POST(request: NextRequest) {
  const admin = await requireAdminWriter();
  const body = await request.json().catch(() => null);
  const assessmentSessionId = String(body?.assessmentSessionId ?? "");
  const email = String(body?.email ?? "").trim().toLowerCase();
  const language = isLang(body?.language) ? body.language : "es";
  if (!assessmentSessionId || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "assessmentSessionId and email are required" }, { status: 400 });
  }

  const session = await prisma.assessmentSession.findUnique({ where: { id: assessmentSessionId } });
  if (!session || session.status !== "completed") return NextResponse.json({ error: "Completed session not found" }, { status: 404 });
  const [config, price] = await Promise.all([
    getAssessmentConfig(session.sourceSlug, language),
    prisma.price.findFirst({ where: { assessmentId: session.assessmentId, productType: "individual", active: true } }),
  ]);
  if (!config || !price) return NextResponse.json({ error: "Assessment has no active price" }, { status: 400 });

  const user = await prisma.user.upsert({ where: { email }, update: {}, create: { email } });
  const order = await prisma.order.create({
    data: {
      userId: user.id,
      assessmentSessionId,
      priceId: price.id,
      amountCents: 0,
      currency: price.currency,
      status: "pending",
      provider: getPaymentProvider().name,
      language,
    },
  });
  const base = process.env.APP_BASE_URL ?? request.nextUrl.origin;
  const path = `${base}/${session.sourceSlug}/session/${assessmentSessionId}`;
  const checkout = await getPaymentProvider().createCheckoutSession({
    orderId: order.id,
    amountCents: 0,
    currency: price.currency,
    productName: getMessages(language).checkout.product(config.name),
    customerEmail: email,
    locale: language,
    branding: { displayName: "INNER", iconUrl: `${base}/inner-icon.png`, buttonColor: "#d1434f", backgroundColor: "#fbefea" },
    successUrl: `${path}/report?checkout=success`,
    cancelUrl: `${path}/paywall?payment=failed`,
  });
  await prisma.order.update({ where: { id: order.id }, data: { providerRef: checkout.providerRef } });
  await logAdminAction({ adminUserId: admin.id, action: "test_purchase", entityType: "Order", entityId: order.id });
  return NextResponse.json({ checkoutUrl: checkout.url, orderId: order.id });
}
