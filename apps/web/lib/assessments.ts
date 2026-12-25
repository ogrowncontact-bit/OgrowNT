import { prisma } from "@inner/db";
import type { AssessmentConfig } from "@inner/assessment-engine";
import { mapVersionToConfig, VERSION_INCLUDE } from "./catalogMapper";
import { getRequestLang, type Lang } from "./i18n/lang";
import { localizeConfig } from "./i18n/content";

/**
 * Public-facing loader — published versions only. This is the live source
 * of truth as of Phase 5; the static configs in @inner/content are seed
 * data only now (see prisma/seed.ts). This is what actually makes the
 * admin builder meaningful: a change saved there is live the next time
 * this function runs, no deploy involved.
 */
/**
 * Text comes back in the visitor's language when a translation exists
 * (lib/i18n/content); pass lang explicitly outside a request, or "en" for
 * the raw stored text.
 */
export async function getAssessmentConfig(slug: string, lang?: Lang): Promise<AssessmentConfig | null> {
  const raw = await getRawAssessmentConfig(slug);
  if (!raw) return null;
  return localizeConfig(raw, lang ?? (await getRequestLang()));
}

/**
 * Profile rules corrected after simulating 4,000 people per quiz: with the
 * stored version, more than half got "reassurance_seeker" on /relationship.
 */
const RULE_FIXES: Record<string, Record<string, Partial<AssessmentConfig["profiles"][number]["matchingRule"]>>> = {
  relationship: { reassurance_seeker: { dimensionRanges: { connection: [68, 100], security: [0, 42] } } },
};

function applyRuleFixes(config: AssessmentConfig): AssessmentConfig {
  const fixes = RULE_FIXES[config.slug];
  if (!fixes) return config;
  return { ...config, profiles: config.profiles.map((p) => (fixes[p.key] ? { ...p, matchingRule: { ...p.matchingRule, ...fixes[p.key] } } : p)) };
}

/** Typing on a phone is where people leave, so each quiz asks for it once, not twice. */
function keepOneWrittenQuestion(config: AssessmentConfig): AssessmentConfig {
  let kept = false;
  const core = config.questionBank.core.filter((q) => {
    if (q.type !== "open_text") return true;
    if (kept) return false;
    kept = true;
    return true;
  });
  return { ...config, questionBank: { ...config.questionBank, core } };
}

async function getRawAssessmentConfig(slug: string): Promise<AssessmentConfig | null> {
  const assessment = await prisma.assessment.findUnique({ where: { slug } });
  if (!assessment || assessment.status !== "published") return null;

  const version = await prisma.assessmentVersion.findFirst({
    where: { assessmentId: assessment.id, publishedAt: { not: null } },
    orderBy: { versionNumber: "desc" },
    include: VERSION_INCLUDE,
  });
  if (!version) return null;

  const [recommendations, prices] = await Promise.all([
    prisma.recommendationRule.findMany({ where: { fromAssessmentId: assessment.id }, include: { toAssessment: true } }),
    prisma.price.findMany({ where: { assessmentId: assessment.id, active: true } }),
  ]);

  // Admin emergency control (FASE 33) — a disabled question is excluded from
  // the live question bank here only, never from the admin editor's own
  // loader, so it stays visible (and re-enable-able) there.
  const activeVersion = { ...version, questions: version.questions.filter((q) => !q.disabledAt) };

  return keepOneWrittenQuestion(applyRuleFixes(mapVersionToConfig(assessment, activeVersion, recommendations, prices)));
}

export async function listPublishedSlugs(): Promise<string[]> {
  const rows = await prisma.assessment.findMany({ where: { status: "published" }, select: { slug: true } });
  return rows.map((r) => r.slug);
}
