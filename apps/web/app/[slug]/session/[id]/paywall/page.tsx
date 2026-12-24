import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { prisma } from "@inner/db";
import { Screen, Button } from "@inner/ui";
import { getAssessmentConfig } from "@/lib/assessments";
import { hasPaidOrderInProgress } from "@/lib/paidOrder";
import { readAnonymousSessionId } from "@/lib/anonymousSession";
import { track } from "@/lib/analytics";
import { getPremiumPreviewItems, getTrustPoints } from "@/lib/landingContent";
import { getQuizLang } from "@/lib/i18n/content";
import { getMessages } from "@/lib/i18n/messages";
import { AbandonmentFeedbackForm } from "@/components/AbandonmentFeedbackForm";

export default async function PaywallPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string; id: string }>;
  searchParams: Promise<{ payment?: string }>;
}) {
  const { slug, id } = await params;
  const { payment } = await searchParams;
  const paymentFailed = payment === "failed";

  const anonymousSessionId = await readAnonymousSessionId();
  if (!anonymousSessionId) redirect(`/${slug}`);

  const session = await prisma.assessmentSession.findUnique({ where: { id } });
  if (!session || session.anonymousSessionId !== anonymousSessionId) notFound();
  if (session.status !== "completed") redirect(`/${slug}/session/${id}`);

  const config = await getAssessmentConfig(session.sourceSlug);
  if (!config) notFound();

  const existingEntitlement = await prisma.entitlement.findFirst({ where: { assessmentSessionId: id } });
  if (existingEntitlement) redirect(`/${slug}/session/${id}/report`);
  if (await hasPaidOrderInProgress(id)) redirect(`/${slug}/session/${id}/report`);

  const profileResult = await prisma.profileResult.findUnique({ where: { assessmentSessionId: id } });
  const primary = profileResult ? config.profiles.find((p) => p.key === profileResult.primaryProfileKey) : undefined;

  const lang = await getQuizLang(session.sourceSlug);
  const m = getMessages(lang).paywall;
  const previewItems = getPremiumPreviewItems(config, lang);

  await track({
    anonymousSessionId,
    eventName: paymentFailed ? "payment_failed" : "paywall_viewed",
    assessmentId: session.assessmentId,
  });

  return (
    <Screen
      align="top"
      footer={
        <Link href={paymentFailed ? `/${slug}/session/${id}/checkout` : `/${slug}/session/${id}/report-preview`}>
          <Button>
            {paymentFailed
              ? m.tryAgain
              : m.preview}
          </Button>
        </Link>
      }
    >
      {paymentFailed && (
        <div role="alert" className="mb-6 rounded-[var(--inner-radius-md)] border border-[var(--inner-line)] bg-[var(--inner-card)] p-4">
          <p className="text-[15px] font-medium text-[var(--inner-ink)]">{m.failedTitle}</p>
          <p className="mt-1 text-[13px] text-[var(--inner-ink-soft)]">
            {m.failedBody}
          </p>
        </div>
      )}

      <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-[var(--inner-muted)]">
        {m.eyebrow}
      </p>
      <h1 className="font-display text-[28px] leading-tight text-[var(--inner-ink)]">
        {m.title}
      </h1>

      {primary && (
        <div className="mt-6 rounded-[var(--inner-radius-lg)] border border-[var(--inner-line)] bg-[var(--inner-card)] p-5">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--inner-muted)]">{m.already}</p>
          <p className="mt-2 text-[16px] font-medium text-[var(--inner-ink)]">{primary.name}</p>
          <p className="mt-1 text-[14px] leading-relaxed text-[var(--inner-ink-soft)]">{primary.descriptionTemplate}</p>
        </div>
      )}

      <p className="mb-3 mt-8 text-xs font-medium uppercase tracking-[0.2em] text-[var(--inner-muted)]">
        {m.stillInside}
      </p>
      <ul className="space-y-3">
        {previewItems.map((item) => (
          <li key={item} className="flex items-start gap-3 text-[16px] text-[var(--inner-ink-soft)]">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="mt-0.5 shrink-0" aria-hidden="true">
              <path
                d="M5 13l4 4L19 7"
                stroke="var(--inner-accent)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            {item}
          </li>
        ))}
      </ul>

      <p className="mb-3 mt-8 text-xs font-medium uppercase tracking-[0.2em] text-[var(--inner-muted)]">{m.lookInside}</p>
      <div className="space-y-2">
        {config.premiumReportStructure.map((section) => (
          <div
            key={section.key}
            className="flex items-center gap-3 rounded-[var(--inner-radius-md)] border border-[var(--inner-line)] px-4 py-3 opacity-60"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="shrink-0 text-[var(--inner-muted)]">
              <rect x="5" y="11" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="2" />
              <path d="M8 11V7a4 4 0 0 1 8 0v4" stroke="currentColor" strokeWidth="2" />
            </svg>
            <span className="text-[14px] text-[var(--inner-ink-soft)]">{section.title}</span>
          </div>
        ))}
      </div>

      <p className="mb-3 mt-8 text-xs font-medium uppercase tracking-[0.2em] text-[var(--inner-muted)]">{m.privacy}</p>
      <ul className="space-y-2">
        {getTrustPoints(lang).map((point) => (
          <li key={point} className="text-[13px] leading-relaxed text-[var(--inner-ink-soft)]">
            {point}
          </li>
        ))}
      </ul>

      {!paymentFailed && <AbandonmentFeedbackForm assessmentSessionId={id} />}
    </Screen>
  );
}
