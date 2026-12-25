import { prisma } from "@inner/db";
import { computeResult } from "@inner/assessment-engine";
import type { AssessmentConfig, SessionState } from "@inner/assessment-engine";
import { buildPracticalGuide, enrichProfileWithAI, generateFreeInsight, type AIModelConfig } from "@inner/ai";
import { dimensionPool } from "@inner/content";
import { track } from "@/lib/analytics";
import { getPublishedPersona } from "@/lib/promptTemplates";
import type { OpenResponseAiMeta } from "@/lib/openResponseAiMeta";
import type { Lang } from "@/lib/i18n/lang";
import { localizedDimensionLabel } from "@/lib/i18n/content";

/**
 * Scores the final session state, runs profile/report-input AI enrichment,
 * and persists DimensionScore/ProfileResult + marks the session completed —
 * exactly the completion branch app/api/sessions/[id]/answer/route.ts has
 * always run inline, extracted so the FASE 29 demo persona seeding route
 * (app/api/admin/demo/start/route.ts) can reuse the same real logic instead
 * of duplicating it. Pure relocation — no behavior change.
 */
export async function completeAssessmentSession(params: {
  id: string;
  anonymousSessionId: string;
  assessmentId: string;
  config: AssessmentConfig;
  state: SessionState;
  modelConfig: AIModelConfig;
  /** FASE 31 §QA SIMULATION — see recordSessionAnswer.ts's identical param. */
  skipAnalytics?: boolean;
  /** Language the visitor took the quiz in — the free insight and enrichment are written in it. */
  language?: Lang;
}): Promise<ReturnType<typeof computeResult>> {
  const { id, anonymousSessionId, assessmentId, config, state, modelConfig, skipAnalytics } = params;
  const language: Lang = params.language ?? "en";
  const dimLabel = (key: string) => localizedDimensionLabel(config.slug, language, key, dimensionPool.find((d) => d.key === key)?.label ?? key);

  const computed = computeResult(config, state);
  const { profileResult, dimensionScores, tensions, contradictions } = computed;
  const persona = await getPublishedPersona(config.slug);

  // Profile AI only narrates the profile the deterministic matcher already
  // picked (§6) — collected tags come from this session's own open answers.
  const openResponses = await prisma.openResponse.findMany({ where: { assessmentSessionId: id } });
  const openAnswerTags = openResponses.flatMap((r) => (r.aiTags as OpenResponseAiMeta | null)?.tags ?? []);

  const insightCall = () => generateFreeInsight(
    {
      primaryProfileName: profileResult.primary.name,
      primaryProfileDescription: profileResult.primary.descriptionTemplate,
      dimensionScores: Object.fromEntries(Object.entries(dimensionScores).map(([k, v]) => [k, v.normalized])),
      openAnswerTags,
      language,
    },
    modelConfig
  );

  const contradictionInputs = contradictions.map((c) => ({
    dimensionKey: c.dimensionKey,
    label: dimLabel(c.dimensionKey),
    strength: 1 - c.consistency,
  }));

  // REPORT INPUT stage: enriches the already-decided profile/tensions/
  // contradictions with themes and narrative insights for the future
  // premium report. Never the decision-maker — profileResult/tensions/
  // contradictions above are already final by the time this runs. Always
  // resolves to *something* structured, AI or not.
  const enrichmentCall = () => enrichProfileWithAI(
    {
      assessmentSlug: config.slug,
      assessmentVersion: config.version,
      primaryProfileName: profileResult.primary.name,
      secondaryProfileNames: profileResult.secondary.map((p) => p.name),
      dimensions: Object.entries(dimensionScores).map(([key, score]) => ({
        key,
        label: dimLabel(key),
        normalized: score.normalized,
        confidence: score.confidence,
      })),
      tensions,
      contradictions: contradictionInputs,
      openAnswerThemes: openAnswerTags,
      language,
    },
    modelConfig,
    persona
  );

  // With a hand-written guide for this language, the result page is built from the scores alone:
  // better text than the free model writes, and the result opens at once instead of after ~7 seconds.
  const hasGuide =
    buildPracticalGuide({
      assessmentSlug: config.slug,
      language,
      dimensionScores: Object.fromEntries(Object.entries(dimensionScores).map(([k, v]) => [k, v.normalized])),
    }).length >= 3;
  const [generatedInsight, enrichment] = hasGuide
    ? [null, { themes: [], insights: [], aiGenerated: false }]
    : await Promise.all([insightCall(), enrichmentCall()]);

  const aiSemanticNotes = {
    insight: generatedInsight?.insight,
    aiGenerated: generatedInsight ? true : undefined,
    themes: enrichment.themes,
    insights: enrichment.insights,
    enrichmentAiGenerated: enrichment.aiGenerated,
  };

  await prisma.$transaction([
    ...Object.entries(dimensionScores).map(([dimensionKey, score]) =>
      prisma.dimensionScore.upsert({
        where: { assessmentSessionId_dimensionKey: { assessmentSessionId: id, dimensionKey } },
        update: { rawScore: score.raw, normalizedScore: score.normalized, confidence: score.confidence, consistency: score.consistency },
        create: {
          assessmentSessionId: id,
          dimensionKey,
          rawScore: score.raw,
          normalizedScore: score.normalized,
          confidence: score.confidence,
          consistency: score.consistency,
        },
      })
    ),
    prisma.profileResult.upsert({
      where: { assessmentSessionId: id },
      update: {
        primaryProfileKey: profileResult.primary.key,
        secondaryProfileKeys: profileResult.secondary.map((p) => p.key),
        tensions: tensions as any,
        contradictions: contradictions as any,
        aiSemanticNotes: aiSemanticNotes as any,
      },
      create: {
        assessmentSessionId: id,
        primaryProfileKey: profileResult.primary.key,
        secondaryProfileKeys: profileResult.secondary.map((p) => p.key),
        tensions: tensions as any,
        contradictions: contradictions as any,
        aiSemanticNotes: aiSemanticNotes as any,
      },
    }),
    prisma.assessmentSession.update({ where: { id }, data: { status: "completed", completedAt: new Date() } }),
  ]);

  if (!skipAnalytics) {
    await track({ anonymousSessionId, eventName: "assessment_completed", assessmentId });
  }

  return computed;
}
