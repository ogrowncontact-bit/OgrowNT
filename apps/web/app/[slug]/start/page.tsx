import { Suspense } from "react";
import { notFound, redirect } from "next/navigation";
import { prisma } from "@inner/db";
import { Screen } from "@inner/ui";
import { getAssessmentConfig } from "@/lib/assessments";
import { getAssessmentCtaState } from "@/lib/assessmentCtaState";
import { readAnonymousSessionId } from "@/lib/anonymousSession";
import { getQuizLang } from "@/lib/i18n/content";
import { AutoStartQuiz } from "@/components/AutoStartQuiz";

export { generateMetadata } from "../page";

/**
 * Direct entry for social links: no landing page, straight to question 1.
 * Returning visitors resume their quiz, or go to their result/report.
 */
export default async function DirectStartPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const config = await getAssessmentConfig(slug);
  if (!config) notFound();
  const assessment = await prisma.assessment.findUnique({ where: { slug }, select: { id: true } });
  if (!assessment) notFound();

  const anonymousSessionId = await readAnonymousSessionId();
  const state = await getAssessmentCtaState({ anonymousSessionId, slug, assessmentId: assessment.id });
  if (state.kind !== "start") redirect(state.href);

  const lang = await getQuizLang(slug);
  return (
    <Screen>
      <h1 className="font-display text-center text-[30px] leading-tight text-[var(--inner-ink)]">{config.name}</h1>
      <Suspense fallback={null}>
        <AutoStartQuiz slug={slug} lang={lang} />
      </Suspense>
    </Screen>
  );
}
