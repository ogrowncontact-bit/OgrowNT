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

export interface Signal {
  key: string;
  level: "high" | "low";
  /** Distance from the middle, 0..50. */
  strength: number;
}

/** The person's areas from most to least marked, with each quiz's scoring quirks already corrected. */
export function strongestSignals(assessmentSlug: string, dimensionScores: Record<string, number>): Signal[] {
  return Object.entries(dimensionScores)
    .filter(([key]) => !IGNORED[assessmentSlug]?.includes(key))
    .map(([key, raw]) => {
      const score = REVERSED[assessmentSlug]?.includes(key) ? 100 - raw : raw;
      return { key, level: score > 50 ? ("high" as const) : ("low" as const), strength: Math.abs(score - 50) };
    })
    .sort((a, b) => b.strength - a.strength || a.key.localeCompare(b.key));
}

/**
 * The person's own situations, strongest first: chosen by the dimensions
 * where their score is furthest from the middle. Same answers, same guide.
 */
export function buildPracticalGuide(params: { assessmentSlug: string; dimensionScores: Record<string, number>; language: string; max?: number }): PracticalGuideItem[] {
  const pack = PACKS[params.language];
  if (!pack) return [];
  return strongestSignals(params.assessmentSlug, params.dimensionScores)
    .filter((d) => pack[d.key] && d.strength >= MIN_DISTANCE)
    .slice(0, params.max ?? 4)
    .map((d) => ({ dimensionKey: d.key, ...pack[d.key][d.level] }));
}
