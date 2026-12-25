import { guideEs } from "./es";
import type { GuidePack, PracticalGuideItem } from "./types";

export type { PracticalGuideItem } from "./types";

const PACKS: Record<string, GuidePack> = { es: guideEs };

/** Far enough from the middle (50) to say something true about the person. */
const MIN_DISTANCE = 8;

/**
 * Same dimension, opposite direction: in the love quiz a high "conflict"
 * score means avoiding it. The relationship quiz mixes "needs predictability"
 * into security, so that one is left out there.
 */
const REVERSED: Record<string, string[]> = { love: ["conflict"] };
const IGNORED: Record<string, string[]> = { relationship: ["security"] };

/**
 * The person's own situations, strongest first: chosen by the dimensions
 * where their score is furthest from the middle. Same answers, same guide.
 */
export function buildPracticalGuide(params: { assessmentSlug: string; dimensionScores: Record<string, number>; language: string; max?: number; minDistance?: number }): PracticalGuideItem[] {
  const pack = PACKS[params.language];
  if (!pack) return [];
  return Object.entries(params.dimensionScores)
    .filter(([key]) => pack[key] && !IGNORED[params.assessmentSlug]?.includes(key))
    .map(([key, raw]) => ({ key, score: REVERSED[params.assessmentSlug]?.includes(key) ? 100 - raw : raw }))
    .filter((d) => Math.abs(d.score - 50) >= (params.minDistance ?? MIN_DISTANCE))
    .sort((a, b) => Math.abs(b.score - 50) - Math.abs(a.score - 50) || a.key.localeCompare(b.key))
    .slice(0, params.max ?? 4)
    .map((d) => ({ dimensionKey: d.key, ...pack[d.key][d.score > 50 ? "high" : "low"] }));
}
