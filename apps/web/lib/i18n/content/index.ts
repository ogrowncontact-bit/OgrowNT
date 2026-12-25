import type { AssessmentConfig } from "@inner/assessment-engine";
import type { Lang } from "../lang";
import type { ContentOverlay } from "./types";
import { lovePt } from "./love.pt";
import { loveEs } from "./love.es";
import { intimacyPt } from "./intimacy.pt";
import { intimacyEs } from "./intimacy.es";
import { relationshipPt } from "./relationship.pt";
import { relationshipEs } from "./relationship.es";
import { jealousyEs } from "./jealousy.es";

const OVERLAYS: Partial<Record<Lang, Record<string, ContentOverlay>>> = {
  pt: { love: lovePt, intimacy: intimacyPt, relationship: relationshipPt },
  es: { love: loveEs, intimacy: intimacyEs, relationship: relationshipEs, jealousy: jealousyEs },
};

export function getContentOverlay(slug: string, lang: Lang): ContentOverlay | null {
  if (lang === "en") return null;
  return OVERLAYS[lang]?.[slug] ?? null;
}

/** True when this quiz has been translated into this language. */
export function hasTranslation(slug: string, lang: Lang): boolean {
  return lang === "en" || Boolean(getContentOverlay(slug, lang));
}

/** Returns a copy of the config with every readable string swapped for the overlay's, keys untouched. */
export function localizeConfig(config: AssessmentConfig, lang: Lang): AssessmentConfig {
  const o = getContentOverlay(config.slug, lang);
  if (!o) return config;
  const q = (question: AssessmentConfig["questionBank"]["core"][number]) => {
    const t = o.questions?.[question.key];
    if (!t) return question;
    return {
      ...question,
      prompt: t.prompt ?? question.prompt,
      options: question.options?.map((opt) => ({ ...opt, label: t.options?.[opt.key] ?? opt.label })),
    };
  };
  return {
    ...config,
    name: o.name ?? config.name,
    hook: o.hook ?? config.hook,
    description: o.description ?? config.description,
    questionBank: { core: config.questionBank.core.map(q), adaptivePool: config.questionBank.adaptivePool.map(q) },
    profiles: config.profiles.map((p) => ({
      ...p,
      name: o.profiles?.[p.key]?.name ?? p.name,
      descriptionTemplate: o.profiles?.[p.key]?.descriptionTemplate ?? p.descriptionTemplate,
    })),
    freeResultTemplate: { ...config.freeResultTemplate, ...o.freeResultTemplate },
    shareTemplate: config.shareTemplate ? { ...config.shareTemplate, ...o.shareTemplate } : config.shareTemplate,
    tensionPairs: config.tensionPairs?.map((t) => ({ ...t, label: o.tensions?.[t.key] ?? t.label })),
    premiumReportStructure: config.premiumReportStructure.map((s) => ({ ...s, title: o.sections?.[s.key] ?? s.title })),
    recommendedNext: config.recommendedNext.map((r) => ({ ...r, bridgeCopy: o.recommendations?.[r.assessmentSlug] ?? r.bridgeCopy })),
  };
}

export function localizedDimensionLabel(slug: string, lang: Lang, key: string, fallback: string): string {
  return getContentOverlay(slug, lang)?.dimensionLabels?.[key] ?? fallback;
}

/** The language to show a quiz's pages in: the visitor's language if that quiz is translated, else English. */
export async function getQuizLang(slug: string): Promise<Lang> {
  const { getRequestLang } = await import("../lang");
  const lang = await getRequestLang();
  return hasTranslation(slug, lang) ? lang : "en";
}
