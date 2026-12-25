import { getSiteUrl } from "../siteUrl";
import { prisma } from "@inner/db";
import { renderReportDeliveryEmail, reportDeliverySubject, renderReportPreparingEmail } from "@inner/email";
import { completeOrder } from "../commerce";
import { getAssessmentConfig } from "../assessments";
import { reportAccessUrl } from "../access";
import { isLang } from "../i18n/lang";
import { getEmailProvider } from "../email";
import { readReportPdf } from "../reportStorage";
import { recordEmailEvent } from "../emailEvents";

function appBaseUrl(): string {
  return getSiteUrl();
}

/** completeOrder() is idempotent by design (see its own docstring) — an admin retry is just calling it again. */
export async function retryReportGeneration(reportId: string): Promise<{ ok: true } | { ok: false; error: string }> {
  const report = await prisma.report.findUnique({
    where: { id: reportId },
    include: { order: { include: { user: true, price: { include: { assessment: true } } } }, assessmentSession: true },
  });
  if (!report) return { ok: false, error: "Report not found" };

  // Only a report that already failed once is a "taking longer than usual"
  // case worth a reassurance email — the normal first-attempt path already
  // gets the purchase-confirmation email from completeOrder() itself.
  if (report.status === "failed") {
    const statusUrl = `${appBaseUrl()}/${report.assessmentSession.sourceSlug}/session/${report.assessmentSessionId}/report`;
    const sendResult = await getEmailProvider().send({
      to: report.order.user.email,
      subject: `${report.order.price.assessment.name} — still preparing your report`,
      html: renderReportPreparingEmail({ assessmentName: report.order.price.assessment.name, statusUrl }),
    });
    await recordEmailEvent({
      userId: report.order.userId,
      type: "report_preparing",
      templateKey: "report_preparing_v1",
      providerRef: sendResult.providerRef,
      relatedEntityId: report.id,
      status: sendResult.ok ? "sent" : "failed",
    });
  }

  try {
    await completeOrder(report.orderId);
    return { ok: true };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : "Retry failed" };
  }
}

/** Re-sends the already-generated PDF without regenerating it — for a report stuck at emailStatus "failed". */
export async function retryReportEmail(reportId: string): Promise<{ ok: true } | { ok: false; error: string }> {
  const report = await prisma.report.findUnique({
    where: { id: reportId },
    include: { order: { include: { user: true, price: { include: { assessment: true } } } }, assessmentSession: true },
  });
  if (!report) return { ok: false, error: "Report not found" };
  if (report.status !== "ready") return { ok: false, error: "Report isn't ready to send yet" };

  const lang = isLang(report.language) ? report.language : "en";
  const [profileResult, config] = await Promise.all([
    prisma.profileResult.findUnique({ where: { assessmentSessionId: report.assessmentSessionId } }),
    getAssessmentConfig(report.assessmentSession.sourceSlug, lang),
  ]);
  const profileName =
    config?.profiles.find((p) => p.key === profileResult?.primaryProfileKey)?.name ?? report.order.price.assessment.name;
  const assessmentName = config?.name ?? report.order.price.assessment.name;
  const reportViewUrl = reportAccessUrl(report.order.userId, `/${report.assessmentSession.sourceSlug}/session/${report.assessmentSessionId}/report`, lang);

  const pdf = report.pdfObjectKey ? await readReportPdf(report.pdfObjectKey).catch(() => null) : null;
  const sendResult = await getEmailProvider().send({
    to: report.order.user.email,
    subject: reportDeliverySubject(assessmentName, lang),
    html: renderReportDeliveryEmail({ assessmentName, profileName, reportViewUrl, hasPdf: !!pdf, lang }),
    attachments: pdf ? [{ filename: "inner-report.pdf", content: pdf, contentType: "application/pdf" }] : [],
  });
  await recordEmailEvent({
    userId: report.order.userId,
    type: "report_delivery",
    templateKey: "report_delivery_v1",
    providerRef: sendResult.providerRef,
    relatedEntityId: report.id,
    status: sendResult.ok ? "sent" : "failed",
  });
  if (!sendResult.ok) return { ok: false, error: "Email provider failed to send" };

  await prisma.report.update({ where: { id: report.id }, data: { deliveredAt: new Date() } });
  return { ok: true };
}
