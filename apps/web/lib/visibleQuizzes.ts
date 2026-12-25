import { listPublishedSlugs } from "./assessments";
import { hasTranslation } from "./i18n/content";
import type { Lang } from "./i18n/lang";

/** Published quizzes that can be taken in this language. A Spanish visitor never gets offered an English quiz. */
export async function listQuizSlugsFor(lang: Lang): Promise<string[]> {
  return (await listPublishedSlugs()).filter((slug) => hasTranslation(slug, lang));
}
