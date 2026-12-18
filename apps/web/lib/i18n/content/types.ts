/**
 * A translation overlay for one assessment. Everything is keyed by the same
 * stable keys the scoring engine uses, so translating never touches scoring:
 * only the text a person reads changes. Anything missing falls back to the
 * English text stored in the database.
 */
export interface ContentOverlay {
  name?: string;
  hook?: string;
  description?: string;
  /** Landing headline/subheadline overrides (admin CMS fields are English). */
  landingHeadline?: string;
  landingSubheadline?: string;
  questions?: Record<string, { prompt?: string; options?: Record<string, string> }>;
  profiles?: Record<string, { name?: string; descriptionTemplate?: string }>;
  freeResultTemplate?: { headline?: string; insightIntro?: string; lockedInsightsLabel?: string };
  shareTemplate?: { shareTitleTemplate?: string; shareTextTemplate?: string };
  tensions?: Record<string, string>;
  sections?: Record<string, string>;
  recommendations?: Record<string, string>;
  dimensionLabels?: Record<string, string>;
}
