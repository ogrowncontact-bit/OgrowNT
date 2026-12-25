import type { Metadata } from "next";
import { Screen } from "@inner/ui";
import { getAssessmentConfig } from "@/lib/assessments";
import { listQuizSlugsFor } from "@/lib/visibleQuizzes";
import { readAnonymousSessionId } from "@/lib/anonymousSession";
import { rankExploreCandidates } from "@/lib/explorePersonalization";
import { PublicFooter, PublicNav } from "@/components/PublicNav";
import { QuizCard } from "@/components/QuizCard";
import { ExploreViewTracker } from "@/components/ExploreViewTracker";
import { ScrollDepthTracker } from "@/components/landing/ScrollDepthTracker";
import { getLaunchModeSlug } from "@/lib/launchMode";
import { getRequestLang } from "@/lib/i18n/lang";
import { getPages } from "@/lib/i18n/pages";

export async function generateMetadata(): Promise<Metadata> {
  const t = getPages(await getRequestLang());
  return { title: t.home.choose, description: t.metaDescription };
}

// Forced dynamic so newly published quizzes appear without a deploy.
export const dynamic = "force-dynamic";

/** Every quiz available in the visitor's language: suggestions first for people who already took one. */
export default async function ExplorePage() {
  const lang = await getRequestLang();
  const t = getPages(lang);
  const slugs = await listQuizSlugsFor(lang);
  const launchModeSlug = getLaunchModeSlug();
  const anonymousSessionId = await readAnonymousSessionId();
  const ranked = anonymousSessionId ? await rankExploreCandidates({ anonymousSessionId, publishedSlugs: slugs }) : null;
  const completed = new Set(ranked?.filter((r) => r.completed).map((r) => r.slug) ?? []);
  const recommended = new Set(ranked?.filter((r) => !r.completed && r.relevanceScore > 0).slice(0, 1).map((r) => r.slug) ?? []);
  const configs = (await Promise.all((ranked ? ranked.map((r) => r.slug) : slugs).map((slug) => getAssessmentConfig(slug, lang)))).filter(
    (c): c is NonNullable<typeof c> => c !== null
  );

  return (
    <Screen align="top" eyebrow={<PublicNav lang={lang} />}>
      <ExploreViewTracker />
      <ScrollDepthTracker />
      <h1 className="font-display text-[30px] leading-tight text-[var(--inner-ink)]">{t.explore.title}</h1>
      <div className="mt-6 space-y-3">
        {configs.map((config) => (
          <QuizCard
            key={config.slug}
            slug={config.slug}
            name={config.name}
            hook={config.hook}
            tag={t.home.cardTag}
            badge={completed.has(config.slug) ? t.explore.completed : recommended.has(config.slug) ? t.explore.recommended : undefined}
            comingSoon={launchModeSlug && launchModeSlug !== config.slug ? t.explore.soon : undefined}
          />
        ))}
      </div>
      <PublicFooter lang={lang} />
    </Screen>
  );
}
