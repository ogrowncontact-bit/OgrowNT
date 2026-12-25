import { prisma, Prisma } from "@inner/db";
import { generateReport, assembleReportDocument, validateReportDocument, type ReportContext, type ReportTension, type ReportContradiction, type ReportDocumentRecommendation } from "@inner/ai";
import { renderReportPdf } from "@inner/pdf";
import { renderReportDeliveryEmail, reportDeliverySubject, renderPurchaseConfirmationEmail, purchaseConfirmationSubject } from "@inner/email";
import { reportAccessUrl } from "./access";
import { dimensionPool } from "@inner/content/dimensions";
import { getAssessmentConfig } from "./assessments";
import { isLang } from "./i18n/lang";
import { localizedDimensionLabel } from "./i18n/content";
import { getEmailProvider } from "./email";
import { storeReportPdf } from "./reportStorage";
import { track } from "./analytics";
import { recordEmailEvent } from "./emailEvents";
import { formatPrice } from "./money";
import type { OpenResponseAiMeta } from "./openResponseAiMeta";
import { ensureAiTelemetryRegistered } from "./aiTelemetry";
import { getAiModelConfig } from "./aiConfig";
import { getPublishedPersona } from "./promptTemplates";
import { selectRecommendation } from "./recommendation";
import { getEmergencyControls, applyAiForceFallback } from "./emergencyControls";

// See the comment in app/api/sessions/[id]/answer/route.ts — registered per
// module realm, not just once globally via instrumentation.ts.
ensureAiTelemetryRegistered();

const englishDimensionLabels = Object.fromEntries(dimensionPool.map((d) => [d.key, d.label]));

/**
 * The one place that turns a paid order into a delivered report — called
 * from both the real Stripe webhook and the dev mock-payment route, so
 * they exercise identical downstream logic (§ commerce flow). Idempotent:
 * safe to call twice for the same order (webhook redelivery, a retried
 * mock click, or an admin-triggered retry after a prior failure) — a
 * Report row is looked up by Order (now unique) *before* spending an AI
 * call, PDF render, or email send, not just de-duplicated after the fact
 * via a database constraint on the entitlement.
 */
export async function completeOrder(orderId: string): Promise<void> {
  const order = await prisma.order.findUnique({ where: { id: orderId }, include: { assessmentSession: true } });
  if (!order) throw new Error(`Order ${orderId} not found`);
  if (order.status === "paid") return;

  const session = order.assessmentSession;
  const config = await getAssessmentConfig(session.sourceSlug, isLang(order.language) ? order.language : "en");
  if (!config) throw new Error(`Unknown assessment for order ${orderId}`);
  const orderLang = isLang(order.language) ? order.language : "en";
  const dimensionLabels = Object.fromEntries(
    Object.entries(englishDimensionLabels).map(([k, v]) => [k, localizedDimensionLabel(config.slug, orderLang, k, v)])
  );
  const assessmentRow = await prisma.assessment.findUniqueOrThrow({ where: { id: session.assessmentId }, select: { releaseVersion: true } });

  const existingReport = await prisma.report.findUnique({ where: { orderId: order.id } });
  const isFirstAttempt = !existingReport;
  if (existingReport && existingReport.status !== "failed") {
    // Already generated (or another call is mid-flight) — never regenerate a
    // paid report unnecessarily. Just make sure downstream state agrees.
    await prisma.entitlement.upsert({
      where: { orderId: order.id },
      update: {},
      create: { userId: order.userId, assessmentSessionId: session.id, orderId: order.id, reportId: existingReport.id },
    });
    await prisma.order.update({ where: { id: order.id }, data: { status: "paid", paidAt: new Date() } });
    return;
  }

  const [profileResultRow, dimensionScoreRows, openResponses, user] = await Promise.all([
    prisma.profileResult.findUnique({ where: { assessmentSessionId: session.id } }),
    prisma.dimensionScore.findMany({ where: { assessmentSessionId: session.id } }),
    prisma.openResponse.findMany({ where: { assessmentSessionId: session.id } }),
    prisma.user.findUniqueOrThrow({ where: { id: order.userId } }),
  ]);
  if (!profileResultRow) throw new Error(`Session ${session.id} has no profile result yet`);

  if (isFirstAttempt) {
    // Sent once, right when payment is confirmed — before AI/PDF generation,
    // which can take a few seconds. Also serves as the "we're preparing it"
    // notice (see docs on renderPurchaseConfirmationEmail), so a customer
    // isn't left wondering between this and the separate report-ready email.
    const statusUrl = reportAccessUrl(order.userId, `/${session.sourceSlug}/session/${session.id}/report`, orderLang);
    const confirmResult = await getEmailProvider().send({
      to: user.email,
      subject: purchaseConfirmationSubject(config.name, orderLang),
      html: renderPurchaseConfirmationEmail({
        assessmentName: config.name,
        priceLabel: formatPrice(order.amountCents, order.currency, orderLang),
        purchaseDateLabel: new Date().toLocaleDateString({ en: "en-IE", es: "es-ES", pt: "pt-BR" }[orderLang], { year: "numeric", month: "long", day: "numeric" }),
        statusUrl,
        lang: orderLang,
      }),
    });
    await recordEmailEvent({
      userId: order.userId,
      type: "purchase_confirmation",
      templateKey: "purchase_confirmation_v1",
      providerRef: confirmResult.providerRef,
      relatedEntityId: order.id,
      status: confirmResult.ok ? "sent" : "failed",
    });
  }

  const primary = config.profiles.find((p) => p.key === profileResultRow.primaryProfileKey);
  if (!primary) throw new Error(`Unknown profile key ${profileResultRow.primaryProfileKey}`);
  const secondaryKeys = (profileResultRow.secondaryProfileKeys as string[]) ?? [];
  const secondaryProfiles = config.profiles.filter((p) => secondaryKeys.includes(p.key));
  const dimensionScores = Object.fromEntries(dimensionScoreRows.map((d) => [d.dimensionKey, d.normalizedScore]));
  const dimensionConfidence = Object.fromEntries(dimensionScoreRows.map((d) => [d.dimensionKey, d.confidence]));
  const openAnswerTags = openResponses.flatMap((r) => (r.aiTags as OpenResponseAiMeta | null)?.tags ?? []);
  const tensions: ReportTension[] = ((profileResultRow.tensions as { label: string; strength: number }[] | null) ?? []).map((t) => ({
    label: t.label,
    strength: t.strength,
  }));
  const contradictions: ReportContradiction[] = (
    (profileResultRow.contradictions as { dimensionKey: string; consistency: number }[] | null) ?? []
  ).map((c) => ({
    label: dimensionLabels[c.dimensionKey] ?? c.dimensionKey,
    strength: 1 - c.consistency,
  }));

  await track({ anonymousSessionId: session.anonymousSessionId, eventName: "report_generation_started", assessmentId: session.assessmentId });

  try {
    // Admin emergency controls (FASE 33) — a paused generation throws into
    // the existing failure path below, which already leaves a retryable
    // Report(status: "failed") row and keeps the order "pending" rather than
    // granting access to nothing; the existing admin retry-generation action
    // resumes it once unpaused. AI fallback is applied per-attempt (not
    // cached across requests) so an admin flipping the switch mid-launch
    // takes effect on the very next generation, not just the next deploy.
    const emergencyControls = await getEmergencyControls();
    if (emergencyControls.reportGenerationPaused) {
      throw new Error("Report generation is paused by admin — will resume automatically once unpaused");
    }
    await applyAiForceFallback();

    const reportContext: ReportContext = {
      assessmentSlug: config.slug,
      primaryProfileKey: primary.key,
      assessmentName: config.name,
      assessmentVersion: config.version,
      primaryProfileName: primary.name,
      primaryProfileDescription: primary.descriptionTemplate,
      secondaryProfileNames: secondaryProfiles.map((p) => p.name),
      dimensionScores,
      dimensionConfidence,
      dimensionLabels,
      tensions,
      contradictions,
      openAnswerThemes: openAnswerTags,
      language: order.language,
      reportType: "individual",
      sections: config.premiumReportStructure.map((s) => ({ key: s.key, title: s.title })),
    };

    const [modelConfig, persona, liveRecommendation] = await Promise.all([
      getAiModelConfig(),
      getPublishedPersona(config.slug),
      selectRecommendation({
        anonymousSessionId: session.anonymousSessionId,
        fromConfig: config,
        primaryProfileName: primary.name,
        dimensionScores,
        language: orderLang,
      }),
    ]);
    const generated = await generateReport(reportContext, modelConfig, persona);

    // Snapshotted once, at generation time — the PDF is a static artifact
    // and can't recompute "already completed" filtering later the way the
    // web report page does live. See ReportView's own note on this split.
    const recommendation: ReportDocumentRecommendation | null = liveRecommendation
      ? { assessmentSlug: liveRecommendation.slug, assessmentName: liveRecommendation.name, bridgeCopy: liveRecommendation.bridgeCopy }
      : null;

    const generatedAt = new Date();
    const document = assembleReportDocument({
      context: reportContext,
      generated,
      assessmentSlug: config.slug,
      recommendation,
      generatedAt,
    });

    // The PDF is a bonus copy. It needs a headless browser that serverless
    // hosting may not have, so a render failure must never block delivery:
    // the web report page is the primary product.
    let pdf: Buffer | null = null;
    try {
      pdf = await renderReportPdf(document);
    } catch (error) {
      console.warn("[commerce] PDF render failed — delivering web report only", error);
    }

    const quality = validateReportDocument(document, pdf ?? undefined);
    if (!quality.ok) {
      // Never blocks delivery — the deterministic fallback already
      // guarantees a non-empty, complete document, so a hard-fail here
      // signals a genuine bug worth knowing about, not a reason to leave a
      // paying customer with nothing. See reportQualityValidator.ts.
      await track({
        anonymousSessionId: session.anonymousSessionId,
        eventName: "report_quality_check_failed",
        assessmentId: session.assessmentId,
        properties: { issues: quality.issues.map((i) => i.type) },
      });
    }

    const report = await prisma.report.upsert({
      where: { orderId: order.id },
      update: {
        status: "ready",
        content: document as any,
        language: generated.language,
        assessmentVersion: config.version,
        assessmentReleaseVersion: assessmentRow.releaseVersion,
        reportEngineVersion: generated.reportEngineVersion,
        promptVersion: generated.promptVersion,
        personaVersion: generated.personaVersion,
        modelVersion: generated.modelVersion,
        failureReason: null,
      },
      create: {
        assessmentSessionId: session.id,
        orderId: order.id,
        templateVersion: 1,
        assessmentVersion: config.version,
        assessmentReleaseVersion: assessmentRow.releaseVersion,
        status: "ready",
        content: document as any,
        language: generated.language,
        reportEngineVersion: generated.reportEngineVersion,
        promptVersion: generated.promptVersion,
        personaVersion: generated.personaVersion,
        modelVersion: generated.modelVersion,
      },
    });

    let objectKey: string | null = null;
    if (pdf) {
      try {
        objectKey = await storeReportPdf(report.id, pdf);
      } catch (error) {
        console.warn("[commerce] PDF storage failed", error);
      }
    }
    const reportViewUrl = reportAccessUrl(order.userId, `/${session.sourceSlug}/session/${session.id}/report`, orderLang);

    const emailProvider = getEmailProvider();
    const sendResult = await emailProvider.send({
      to: user.email,
      subject: reportDeliverySubject(config.name, orderLang),
      html: renderReportDeliveryEmail({ assessmentName: config.name, profileName: primary.name, reportViewUrl, hasPdf: !!pdf, lang: orderLang }),
      attachments: pdf ? [{ filename: "inner-report.pdf", content: pdf, contentType: "application/pdf" }] : [],
    });
    await recordEmailEvent({
      userId: order.userId,
      type: "report_delivery",
      templateKey: "report_delivery_v1",
      providerRef: sendResult.providerRef,
      relatedEntityId: report.id,
      status: sendResult.ok ? "sent" : "failed",
    });

    try {
      await prisma.$transaction([
        prisma.report.update({
          where: { id: report.id },
          data: { pdfObjectKey: objectKey, deliveredAt: sendResult.ok ? new Date() : null },
        }),
        prisma.order.update({ where: { id: order.id }, data: { status: "paid", paidAt: new Date() } }),
        prisma.entitlement.upsert({
          where: { orderId: order.id },
          update: { reportId: report.id },
          create: { userId: order.userId, assessmentSessionId: session.id, orderId: order.id, reportId: report.id },
        }),
      ]);
    } catch (error) {
      // A concurrent call for the same order (a double-click, a retried mock
      // click, or Stripe's documented at-least-once webhook redelivery) can
      // race past the existing-report guard above before either has
      // committed the report row. Entitlement.orderId is unique, so the
      // loser hits P2002 here — that's the other call having already
      // finished the job, not a real failure.
      const isDuplicateEntitlement = error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002";
      if (!isDuplicateEntitlement) throw error;
      return;
    }

    await track({ anonymousSessionId: session.anonymousSessionId, eventName: "payment_completed", assessmentId: session.assessmentId });
    await track({ anonymousSessionId: session.anonymousSessionId, eventName: "report_generated", assessmentId: session.assessmentId });
    if (sendResult.ok) {
      await track({ anonymousSessionId: session.anonymousSessionId, eventName: "report_delivered", assessmentId: session.assessmentId });
    } else {
      await track({ anonymousSessionId: session.anonymousSessionId, eventName: "report_email_failed", assessmentId: session.assessmentId });
    }
  } catch (error) {
    // Payment already succeeded by the time this runs (this function is only
    // ever called after provider confirmation) — a failure here must never
    // look like a failed purchase. Keep a durable, retryable failure record
    // instead of losing the report entirely; the order stays "pending" so
    // the paywall/report page keeps showing the "being created" state
    // rather than granting access to nothing.
    const reason = error instanceof Error ? error.message : "Unknown report generation error";
    await prisma.report.upsert({
      where: { orderId: order.id },
      update: { status: "failed", failureReason: reason },
      create: { assessmentSessionId: session.id, orderId: order.id, templateVersion: 1, assessmentVersion: config.version, status: "failed", failureReason: reason, content: Prisma.JsonNull },
    });
    await track({ anonymousSessionId: session.anonymousSessionId, eventName: "report_generation_failed", assessmentId: session.assessmentId });
    throw error;
  }
}
