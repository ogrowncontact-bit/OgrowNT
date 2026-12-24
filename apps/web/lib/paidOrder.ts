import { prisma } from "@inner/db";
import { getPaymentProvider } from "./payments";

/**
 * True when this session was already paid for but the report isn't delivered
 * yet. The entitlement is only written once the report has been generated
 * (about a minute after payment, see lib/commerce.ts), so until then the only
 * proof of purchase is the provider's own status. Without this check a buyer
 * returning from Stripe was sent back to the paywall and could pay twice.
 */
export async function hasPaidOrderInProgress(assessmentSessionId: string): Promise<boolean> {
  const orders = await prisma.order.findMany({
    where: { assessmentSessionId, status: "pending", providerRef: { not: null } },
    orderBy: { createdAt: "desc" },
    take: 3,
    select: { providerRef: true },
  });
  if (orders.length === 0) return false;
  const statuses = await Promise.all(orders.map((o) => getPaymentProvider().getPaymentStatus(o.providerRef!)));
  return statuses.includes("paid");
}
