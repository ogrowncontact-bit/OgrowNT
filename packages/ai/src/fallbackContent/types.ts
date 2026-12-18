/**
 * Hand-written report text used when AI generation is unavailable. Still
 * personal: each section is picked by the person's own score on the
 * matching dimension (high / mid / low) and by their profile.
 */
export type Level = "high" | "mid" | "low";

export interface FallbackPack {
  /** Report section key -> dimension it is written from. */
  sectionDimension: Record<string, string>;
  dims: Record<string, Record<Level, string>>;
  profiles: Record<string, { strengths: string; friction: string; misunderstood: string }>;
  t: {
    signature: (name: string, description: string) => string;
    dominant: (name: string, label: string, score: number) => string;
    tension: (label: string) => string;
    contradiction: (label: string) => string;
    noTension: string;
    reflection: (label: string) => string;
    finalNote: (name: string) => string;
    reflectionQuestions: (top: string, tension?: string) => string[];
  };
}

export function levelOf(score: number): Level {
  return score >= 60 ? "high" : score <= 40 ? "low" : "mid";
}
