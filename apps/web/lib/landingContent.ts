import type { AssessmentConfig } from "@inner/assessment-engine";
import { prisma } from "@inner/db";
import { sectionObjectiveFor, type SectionRole } from "@inner/ai";
import type { Lang } from "./i18n/lang";
import { getMessages } from "./i18n/messages";

/**
 * Landing-page copy derived entirely from real config data — no fabricated
 * social proof, stats, or testimonials (the spec's own explicit
 * instruction: "If there is no real data, hide these sections"). FAQ
 * answers describe actual implemented behavior only.
 */

export interface FaqItem {
  question: string;
  answer: string;
}

/**
 * CMS-editable landing copy, admin-editable via the "Landing Page" section
 * of AssessmentEditor.tsx without touching code (FASE 23 §CONTENT MODEL).
 * Lives on Assessment directly (see schema.prisma), separate from
 * AssessmentConfig — this is presentation copy, not scoring config, and
 * keeping it out of the assessment-engine's framework-free domain type
 * avoids mixing concerns that don't belong together.
 */
export interface LandingContentOverrides {
  headline: string | null;
  subheadline: string | null;
  curiosityHook: string | null;
  exampleInsight: string | null;
  ctaLabel: string | null;
  extraFaqItems: FaqItem[];
}

export async function getLandingContentOverrides(slug: string): Promise<LandingContentOverrides> {
  const row = await prisma.assessment.findUnique({
    where: { slug },
    select: { landingHeadline: true, landingSubheadline: true, curiosityHook: true, exampleInsight: true, ctaLabel: true, extraFaqItems: true },
  });
  return {
    headline: row?.landingHeadline ?? null,
    subheadline: row?.landingSubheadline ?? null,
    curiosityHook: row?.curiosityHook ?? null,
    exampleInsight: row?.exampleInsight ?? null,
    ctaLabel: row?.ctaLabel ?? null,
    extraFaqItems: (row?.extraFaqItems as FaqItem[] | null) ?? [],
  };
}

export function getFaqItems(config: AssessmentConfig, extraFaqItems: FaqItem[] = [], lang: Lang = "en"): FaqItem[] {
  const f = getMessages(lang).faq;
  const base: FaqItem[] = [
    { question: f.whatIs(config.name), answer: config.description },
    { question: f.howLongQ, answer: f.howLongA(config.recommendedQuestions) },
    { question: f.diagnosisQ, answer: f.diagnosisA },
    { question: f.accountQ, answer: f.accountA },
    { question: f.afterQ, answer: f.afterA },
    { question: f.receiveQ, answer: f.receiveA },
    { question: f.laterQ, answer: f.laterA },
    { question: f.therapyQ, answer: f.therapyA },
  ];
  // Admin-added FAQ items are written in English, so they only show to English visitors.
  return lang === "en" ? [...base, ...extraFaqItems] : base;
}

/** Shared trust copy — identical on every /[slug] landing page and the homepage. */
export const TRUST_POINTS = getMessages("en").trust;

export function getTrustPoints(lang: Lang = "en"): string[] {
  return getMessages(lang).trust;
}

export interface DiscoveryPoint {
  title: string;
}

/**
 * A curated subset of the premium report's own section titles — genuine
 * content the report actually contains, not invented teaser copy. Picks
 * up to 5, skipping the more generic wrap-up sections (signature/strengths/
 * friction/tension/reflection/final note) in favor of ones specific to
 * this particular assessment's subject matter.
 */
const GENERIC_SECTION_KEYS = new Set([
  "signature",
  "dominant_pattern",
  "strengths",
  "friction_points",
  "blind_spots",
  "inner_tension",
  "reflection",
  "final_note",
  "misunderstood_aspects",
]);

export function getDiscoveryPoints(config: AssessmentConfig): DiscoveryPoint[] {
  const specific = config.premiumReportStructure.filter((s) => !GENERIC_SECTION_KEYS.has(s.key));
  const pool = specific.length >= 3 ? specific : config.premiumReportStructure;
  return pool.slice(0, 5).map((s) => ({ title: s.title }));
}

/**
 * "What's inside the premium report" (FASE 23 §PREMIUM REPORT SECTION) —
 * derived from the same SectionRole taxonomy the report engine itself uses
 * to tag every generated section (packages/ai/src/promptEngine/
 * sectionObjectives.ts), plus the two fields every ReportDocument always
 * carries (reflectionQuestions, recommendation). Real structure, not
 * invented marketing copy — never states a page count, since none is
 * configured anywhere in the system.
 */
export function getPremiumPreviewItems(config: AssessmentConfig, lang: Lang = "en"): string[] {
  const labels = getMessages(lang).roles;
  const roles = new Set<SectionRole>();
  for (const section of config.premiumReportStructure) {
    roles.add(sectionObjectiveFor(section.key, section.title).role);
  }
  const items = [...roles].map((r) => labels[r]);
  if (!items.includes(labels.reflection)) items.push(labels.reflection);
  items.push(labels.next);
  return [...new Set(items)];
}
