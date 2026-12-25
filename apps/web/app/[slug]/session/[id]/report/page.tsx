import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { prisma } from "@inner/db";
import { Screen, LoadingState } from "@inner/ui";
import { buildPracticalGuide, type ReportDocument } from "@inner/ai";
import { taglineFor } from "@/lib/taglines";
import { getAssessmentConfig } from "@/lib/assessments";
import { hasPaidOrderInProgress } from "@/lib/paidOrder";
import { readAnonymousSessionId } from "@/lib/anonymousSession";
import { readAccessUserId, reportAccessUrl } from "@/lib/access";
import { selectRecommendation } from "@/lib/recommendation";
import { track } from "@/lib/analytics";
import { ReportPolling } from "@/components/ReportPolling";
import { RecommendationLink } from "@/components/RecommendationLink";
import { ReportView } from "@/components/ReportView";
import { getQuizLang } from "@/lib/i18n/content";
import { getMessages } from "@/lib/i18n/messages";
import { ReportFeedbackForm } from "@/components/ReportFeedbackForm";
import { PurchaseFeedbackForm } from "@/components/PurchaseFeedbackForm";
import { SaveToWhatsAppButton } from "@/components/SaveToWhatsAppButton";
import { PrintReportButton } from "@/components/PrintReportButton";

export const metadata = { robots: { index: false, follow: false } };

const REPORT_PAGE_UI = {
  en: { save: "Save as PDF", wa: "Save to my WhatsApp", waText: "My INNER report. Private link, works for 90 days:", saveNote: "Send it to your own chat so you can open it on any device for 90 days. The link is personal: don't share it.", next: "Next discovery", go: "Explore", explore: "Explore all INNER experiences" },
  es: { save: "Guardar como PDF", wa: "Guardar en mi WhatsApp", waText: "Mi informe de INNER. Enlace privado, funciona 90 días:", saveNote: "Envíatelo a tu propio chat y podrás abrirlo en cualquier dispositivo durante 90 días. El enlace es personal: no lo compartas.", next: "Tu siguiente test", go: "Hacer", explore: "Ver todos los tests de INNER" },
  pt: { save: "Salvar como PDF", wa: "Guardar no meu WhatsApp", waText: "Meu relatório da INNER. Link privado, funciona por 90 dias:", saveNote: "Envie para a sua própria conversa e abra em qualquer aparelho por 90 dias. O link é pessoal: não compartilhe.", next: "Seu próximo teste", go: "Fazer", explore: "Ver todos os testes da INNER" },
};

export default async function ReportPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string; id: string }>;
  searchParams: Promise<{ checkout?: string }>;
}) {
  const { slug, id } = await params;
  const { checkout } = await searchParams;

  const currentAnonymousSessionId = await readAnonymousSessionId();
  const accessUserId = await readAccessUserId();
  if (!currentAnonymousSessionId && !accessUserId) redirect(`/${slug}`);

  const session = await prisma.assessmentSession.findUnique({ where: { id }, include: { anonymousSession: true } });
  if (!session) notFound();

  const ownsViaCurrentSession = currentAnonymousSessionId !== null && session.anonymousSessionId === currentAnonymousSessionId;
  const ownsViaMagicLink = accessUserId !== null &&
    (session.anonymousSession.userId === accessUserId ||
      // Bought with this email even if the quiz browser is now tied to another one.
      (await prisma.entitlement.count({ where: { assessmentSessionId: id, userId: accessUserId } })) > 0);
  if (!ownsViaCurrentSession && !ownsViaMagicLink) notFound();

  // Attribute analytics/recommendation to the session's own anonymous session, not the
  // current browser's — when reached via magic link from a different device, there may
  // be no anonymous session cookie in this browser at all.
  const anonymousSessionId = session.anonymousSessionId;

  const config = await getAssessmentConfig(session.sourceSlug);
  const lang = await getQuizLang(session.sourceSlug);
  const rm = getMessages(lang).report;
  if (!config) notFound();

  const entitlement = await prisma.entitlement.findFirst({ where: { assessmentSessionId: id } });
  if (!entitlement) {
    // No entitlement yet doesn't necessarily mean "never paid" — report
    // generation can fail *after* payment succeeds (an entitlement is only
    // ever created on the success path, see lib/commerce.ts). Redirecting a
    // paying customer back to the paywall would wrongly ask them to pay
    // again, so check for a durable failure record first.
    const failedReport = await prisma.report.findFirst({ where: { assessmentSessionId: id, status: "failed" } });
    if (failedReport) {
      return (
        <Screen align="top">
          <LoadingState
            eyebrow={rm.wait}
            title={rm.failedTitle}
            body={rm.failedBody}
          />
          <p className="mt-6">
            <Link href="/support" className="text-[13px] text-[var(--inner-muted)] underline underline-offset-4">
              Contact support
            </Link>
          </p>
          <ReportPolling lang={lang} />
        </Screen>
      );
    }
    if (await hasPaidOrderInProgress(id)) {
      return (
        <Screen align="top">
          <LoadingState eyebrow={rm.wait} title={rm.pendingTitle} body={rm.pendingBody} />
          <ReportPolling lang={lang} />
        </Screen>
      );
    }
    redirect(`/${slug}/session/${id}/paywall`);
  }

  // Computed from the assessment itself, not the report — available as soon as the
  // free result is, independent of whether report generation has finished.
  const profileResult = await prisma.profileResult.findUnique({ where: { assessmentSessionId: id } });
  const primary = config.profiles.find((p) => p.key === profileResult?.primaryProfileKey);

  let recommendation: Awaited<ReturnType<typeof selectRecommendation>> = null;
  if (primary) {
    const dimensionScoreRows = await prisma.dimensionScore.findMany({ where: { assessmentSessionId: id } });
    recommendation = await selectRecommendation({
      anonymousSessionId,
      fromConfig: config,
      primaryProfileName: primary.name,
      language: lang,
      dimensionScores: Object.fromEntries(dimensionScoreRows.map((d) => [d.dimensionKey, d.normalizedScore])),
    });
  }

  const report = entitlement.reportId ? await prisma.report.findUnique({ where: { id: entitlement.reportId } }) : null;
  if (!report) {
    // Payment succeeded but generation is still in flight — expected under real
    // (non-mock) Stripe, where the browser lands here before the webhook that
    // runs completeOrder() is guaranteed to have processed. ReportPolling
    // refreshes this server component until the report shows up.
    return (
      <Screen align="top">
        <LoadingState
          eyebrow={rm.wait}
          title={rm.pendingTitle}
          body={rm.pendingBody}
        />
        {recommendation && <RecommendationCard recommendation={recommendation} fromAssessmentId={session.assessmentId} ui={REPORT_PAGE_UI[lang]} />}
        <ReportPolling lang={lang} />
      </Screen>
    );
  }

  await track({
    anonymousSessionId,
    eventName: "report_viewed",
    assessmentId: session.assessmentId,
    properties: { reportId: report.id },
  });

  if (recommendation) {
    await track({ anonymousSessionId, eventName: "recommendation_viewed", assessmentId: session.assessmentId });
  }

  const document = report.content as unknown as ReportDocument;
  const reportLang = document.meta?.language === "es" || document.meta?.language === "pt" ? document.meta.language : "en";
  const ui = REPORT_PAGE_UI[reportLang];
  const existingFeedback = await prisma.reportFeedback.findUnique({ where: { reportId: report.id } });
  const existingPurchaseFeedback = await prisma.purchaseFeedback.findUnique({ where: { orderId: entitlement.orderId } });

  return (
    <Screen align="top">
      <div className="mb-8 print:hidden">
        <SaveToWhatsAppButton label={ui.wa} text={`${ui.waText} ${reportAccessUrl(entitlement.userId, `/${slug}/session/${id}/report`, reportLang)}`} />
        <p className="mb-5 mt-3 text-[14px] leading-relaxed text-[var(--inner-ink-soft)]">{ui.saveNote}</p>
        <PrintReportButton label={ui.save} />
      </div>

      <ReportView
        assessmentLabel={config.name}
        document={document}
        profileKey={profileResult?.primaryProfileKey}
        tagline={profileResult ? taglineFor(session.sourceSlug, profileResult.primaryProfileKey, reportLang) : undefined}
        guide={buildPracticalGuide({
          assessmentSlug: session.sourceSlug,
          language: reportLang,
          dimensionScores: Object.fromEntries(document.dimensions.map((d) => [d.key, d.normalized])),
        })}
        recommendationSlot={recommendation && <RecommendationCard recommendation={recommendation} fromAssessmentId={session.assessmentId} ui={ui} />}
      />

      {!existingFeedback && (
        <div className="mb-8">
          <ReportFeedbackForm reportId={report.id} lang={reportLang} />
        </div>
      )}

      {checkout === "success" && !existingPurchaseFeedback && (
        <div className="mb-8">
          <PurchaseFeedbackForm orderId={entitlement.orderId} lang={reportLang} />
        </div>
      )}

      <p className="mb-12 mt-12 text-center">
        <Link href="/explore" className="text-[13px] text-[var(--inner-muted)] underline underline-offset-4">
          {ui.explore}
        </Link>
      </p>
    </Screen>
  );
}

function RecommendationCard({
  recommendation,
  fromAssessmentId,
  ui,
}: {
  recommendation: NonNullable<Awaited<ReturnType<typeof selectRecommendation>>>;
  fromAssessmentId: string;
  ui: (typeof REPORT_PAGE_UI)["en"];
}) {
  return (
    <div className="mb-12 mt-12 rounded-[var(--inner-radius-lg)] border border-[var(--inner-line)] bg-[var(--inner-card)] p-6">
      <p className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-[var(--inner-muted)]">{ui.next}</p>
      <p className="text-[15px] leading-relaxed text-[var(--inner-ink-soft)]">{recommendation.bridgeCopy}</p>
      <RecommendationLink
        href={`/${recommendation.slug}`}
        fromAssessmentId={fromAssessmentId}
        toSlug={recommendation.slug}
        className="mt-4 inline-block rounded-[var(--inner-radius-pill)] bg-[var(--inner-accent)] px-5 py-3 text-[14px] font-medium text-[var(--inner-accent-contrast)]"
      >
        {ui.go} {recommendation.name} →
      </RecommendationLink>
    </div>
  );
}
