import { notFound, redirect } from "next/navigation";
import { prisma } from "@inner/db";
import { getAssessmentConfig } from "@/lib/assessments";
import { hasPaidOrderInProgress } from "@/lib/paidOrder";
import { readAnonymousSessionId } from "@/lib/anonymousSession";
import { track } from "@/lib/analytics";
import { CheckoutForm } from "@/components/CheckoutForm";
import { getPremiumPreviewItems } from "@/lib/landingContent";
import { formatPrice } from "@/lib/money";
import { getQuizLang } from "@/lib/i18n/content";
import { getMessages } from "@/lib/i18n/messages";

export default async function CheckoutPage({ params }: { params: Promise<{ slug: string; id: string }> }) {
  const { slug, id } = await params;

  const anonymousSessionId = await readAnonymousSessionId();
  if (!anonymousSessionId) redirect(`/${slug}`);

  const session = await prisma.assessmentSession.findUnique({ where: { id } });
  if (!session || session.anonymousSessionId !== anonymousSessionId) notFound();
  if (session.status !== "completed") redirect(`/${slug}/session/${id}`);

  const config = await getAssessmentConfig(session.sourceSlug);
  if (!config) notFound();

  // Already purchased — go straight to the report instead of charging again.
  const existingEntitlement = await prisma.entitlement.findFirst({ where: { assessmentSessionId: id } });
  if (existingEntitlement) redirect(`/${slug}/session/${id}/report`);
  if (await hasPaidOrderInProgress(id)) redirect(`/${slug}/session/${id}/report`);

  const profileResult = await prisma.profileResult.findUnique({ where: { assessmentSessionId: id } });
  const primary = profileResult ? config.profiles.find((p) => p.key === profileResult.primaryProfileKey) : undefined;

  const price = config.pricing.individual;
  const lang = await getQuizLang(session.sourceSlug);

  // This page is now where a visitor first sees the paid offer, so it keeps the
  // funnel's "Paywall viewed" stage alive (checkout_started fires on submit).
  await track({ anonymousSessionId, eventName: "paywall_viewed", assessmentId: session.assessmentId });

  return (
    <CheckoutForm
      assessmentSessionId={id}
      productName={getMessages(lang).checkout.product(config.name)}
      priceLabel={price ? formatPrice(price.amountCents, price.currency, lang) : ""}
      profileName={primary?.name}
      items={getPremiumPreviewItems(config, lang).slice(0, 5)}
      lang={lang}
    />
  );
}
