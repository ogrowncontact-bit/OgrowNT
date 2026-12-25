import type { AssessmentConfig, DimensionKey, DimensionState, ProfileDefinition, ProfileMatchingRule, ProfileResult } from "./types";

function inRange(score: number, range: [number, number]): boolean {
  return score >= range[0] && score <= range[1];
}

function scoreOf(scores: Record<DimensionKey, DimensionState>, dimKey: DimensionKey): number {
  return scores[dimKey]?.normalized ?? 50;
}

function satisfiesRequired(rule: ProfileMatchingRule, scores: Record<DimensionKey, DimensionState>): boolean {
  return Object.entries(rule.dimensionRanges).every(([dimKey, range]) => !range || inRange(scoreOf(scores, dimKey), range));
}

function violatesExclusion(rule: ProfileMatchingRule, scores: Record<DimensionKey, DimensionState>): boolean {
  return Object.entries(rule.excludeConditions ?? {}).some(([dimKey, range]) => !!range && inRange(scoreOf(scores, dimKey), range));
}

function optionalMatchCount(rule: ProfileMatchingRule, scores: Record<DimensionKey, DimensionState>): number {
  return Object.entries(rule.optionalConditions ?? {}).filter(([dimKey, range]) => !!range && inRange(scoreOf(scores, dimKey), range)).length;
}

/** The worst miss against a profile's required ranges, in points. 0 when every one is met. One clear contradiction is enough to rule a profile out. */
function gapToProfile(rule: ProfileMatchingRule, scores: Record<DimensionKey, DimensionState>): number {
  const entries = Object.entries(rule.dimensionRanges).filter((e): e is [DimensionKey, [number, number]] => !!e[1]);
  if (entries.length === 0) return Infinity;
  return Math.max(...entries.map(([dimKey, [min, max]]) => Math.max(0, min - scoreOf(scores, dimKey), scoreOf(scores, dimKey) - max)));
}

/**
 * How clearly the scores express a profile, 0..1. "60 to 100" is met more
 * strongly at 90 than at 61; a middle range is met best at its centre.
 */
function strengthOf(rule: ProfileMatchingRule, scores: Record<DimensionKey, DimensionState>): number {
  const entries = Object.entries(rule.dimensionRanges).filter((e): e is [DimensionKey, [number, number]] => !!e[1]);
  if (entries.length === 0) return 0;
  const total = entries.reduce((sum, [dimKey, [min, max]]) => {
    const score = scoreOf(scores, dimKey);
    const span = Math.max(1, max - min);
    if (max >= 100) return sum + (score - min) / span;
    if (min <= 0) return sum + (max - score) / span;
    return sum + (1 - Math.abs(score - (min + max) / 2) / (span / 2)) * 0.5;
  }, 0);
  return total / entries.length;
}

export interface RankedProfile {
  profile: ProfileDefinition;
  satisfiesRequired: boolean;
  excluded: boolean;
  optionalMatches: number;
  /** Worst miss against the required ranges, in points (0 = all met). */
  gap: number;
  fit: number;
}

const OPTIONAL_WEIGHT = 0.12;
const PRIORITY_WEIGHT = 0.01;

/**
 * Ranks every profile, so a primary and an ordered secondary list both fall
 * out of one pass. Profiles whose required ranges are met come first,
 * ordered by how clearly the scores express them; the rest follow by how
 * close they come. Authored priority only settles near-ties: letting it
 * decide outright gave most people the same profile, and let optional
 * matches pick one that contradicted the person's own scores.
 */
export function rankProfiles(config: AssessmentConfig, scores: Record<DimensionKey, DimensionState>): RankedProfile[] {
  return config.profiles
    .map((profile) => {
      const rule = profile.matchingRule;
      const excluded = violatesExclusion(rule, scores);
      const optionalMatches = optionalMatchCount(rule, scores);
      const optionalTotal = Object.values(rule.optionalConditions ?? {}).filter(Boolean).length;
      const optionalShare = optionalTotal > 0 ? optionalMatches / optionalTotal : 0;
      return {
        profile,
        satisfiesRequired: !excluded && satisfiesRequired(rule, scores),
        excluded,
        optionalMatches,
        gap: gapToProfile(rule, scores) + (excluded ? 15 : 0),
        fit: strengthOf(rule, scores) + optionalShare * OPTIONAL_WEIGHT + (profile.priority ?? 0) * PRIORITY_WEIGHT,
      };
    })
    .sort((a, b) => {
      if (a.satisfiesRequired !== b.satisfiesRequired) return a.satisfiesRequired ? -1 : 1;
      if (!a.satisfiesRequired && Math.abs(a.gap - b.gap) > 0.5) return a.gap - b.gap;
      return b.fit - a.fit;
    });
}

/**
 * Deterministic profile matching — the arithmetic decides which profile(s)
 * fit; Profile AI (Phase 2) narrates this decision afterward, it does not
 * make it. See docs/ARCHITECTURE.md §6.
 */
export function matchProfiles(config: AssessmentConfig, scores: Record<DimensionKey, DimensionState>): ProfileResult {
  const ranked = rankProfiles(config, scores);
  const [primary, ...rest] = ranked;
  return {
    primary: primary.profile,
    secondary: rest.slice(0, 3).map((r) => r.profile),
  };
}

export interface ConditionExplanation {
  dimensionKey: DimensionKey;
  range: [number, number];
  score: number;
  satisfied: boolean;
}

export interface ProfileMatchExplanation {
  profileKey: string;
  isPrimary: boolean;
  required: ConditionExplanation[];
  optional: ConditionExplanation[];
  excluded: ConditionExplanation[];
  satisfiesRequired: boolean;
  isExcluded: boolean;
  optionalMatches: number;
}

function explainConditions(
  conditions: Partial<Record<DimensionKey, [number, number]>>,
  scores: Record<DimensionKey, DimensionState>
): ConditionExplanation[] {
  return Object.entries(conditions)
    .filter((entry): entry is [DimensionKey, [number, number]] => !!entry[1])
    .map(([dimensionKey, range]) => {
      const score = scoreOf(scores, dimensionKey);
      return { dimensionKey, range, score, satisfied: inRange(score, range) };
    });
}

/**
 * "Why did this person receive this profile?" — traces the primary
 * profile's decision back through every condition that was checked, not
 * just the ones that passed. Pairs with scoring.ts's explainDimension for
 * the full answers → signals → dimensions → conditions → profile chain.
 */
export function explainProfileMatch(config: AssessmentConfig, scores: Record<DimensionKey, DimensionState>): ProfileMatchExplanation[] {
  const ranked = rankProfiles(config, scores);
  const primaryKey = ranked[0]?.profile.key;

  return ranked.map((r) => ({
    profileKey: r.profile.key,
    isPrimary: r.profile.key === primaryKey,
    required: explainConditions(r.profile.matchingRule.dimensionRanges, scores),
    optional: explainConditions(r.profile.matchingRule.optionalConditions ?? {}, scores),
    excluded: explainConditions(r.profile.matchingRule.excludeConditions ?? {}, scores),
    satisfiesRequired: r.satisfiesRequired,
    isExcluded: r.excluded,
    optionalMatches: r.optionalMatches,
  }));
}
