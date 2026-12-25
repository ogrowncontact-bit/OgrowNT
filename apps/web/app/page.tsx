import { Suspense } from "react";
import Link from "next/link";
import { Screen } from "@inner/ui";
import { prisma } from "@inner/db";
import { getAssessmentConfig } from "@/lib/assessments";
import { listQuizSlugsFor } from "@/lib/visibleQuizzes";
import { getTrustPoints } from "@/lib/landingContent";
import { PublicFooter, PublicNav } from "@/components/PublicNav";
import { QuizCard } from "@/components/QuizCard";
import { ArtTile, profileArt } from "@/components/Art";
import { AssessmentCTA } from "@/components/landing/AssessmentCTA";
import { getAssessmentCtaState } from "@/lib/assessmentCtaState";
import { readAnonymousSessionId } from "@/lib/anonymousSession";
import { getRequestLang } from "@/lib/i18n/lang";
import { getMessages } from "@/lib/i18n/messages";
import { getPages } from "@/lib/i18n/pages";

/** The quiz the homepage starts in one tap — the most-taken one. */
const FEATURED_SLUG = "love";

// Forced dynamic: the catalog has to reflect newly published quizzes immediately.
export const dynamic = "force-dynamic";

export default async function Home() {
  const lang = await getRequestLang();
  const t = getPages(lang).home;
  const m = getMessages(lang);
  const slugs = await listQuizSlugsFor(lang);
  const configs = (await Promise.all(slugs.map((slug) => getAssessmentConfig(slug, lang)))).filter((c): c is NonNullable<typeof c> => c !== null);
  configs.sort((a, b) => Number(b.slug === FEATURED_SLUG) - Number(a.slug === FEATURED_SLUG) || a.name.localeCompare(b.name));

  const [featured, anonymousSessionId] = await Promise.all([
    prisma.assessment.findUnique({ where: { slug: FEATURED_SLUG }, select: { id: true, status: true } }),
    readAnonymousSessionId(),
  ]);
  const featuredCta =
    featured && featured.status === "published" ? await getAssessmentCtaState({ anonymousSessionId, slug: FEATURED_SLUG, assessmentId: featured.id }) : null;

  return (
    <Screen align="top" eyebrow={<PublicNav lang={lang} />}>
      <div className="-mt-2 mb-6 grid grid-cols-4 gap-2">
        {["independent_connector", "deep_connector", "careful_observer", "secure_explorer"].map((key) => (
          <ArtTile key={key} piece={profileArt(key)} className="aspect-square rounded-[var(--inner-radius-sm)]" />
        ))}
      </div>
      <h1 className="font-display text-[34px] leading-[1.12] text-[var(--inner-ink)]">{t.title}</h1>
      <p className="mt-4 text-[17px] leading-relaxed text-[var(--inner-ink-soft)]">{t.body}</p>
      <div className="mt-6">
        {featuredCta ? (
          <Suspense fallback={null}>
            <AssessmentCTA slug={FEATURED_SLUG} ctaState={featuredCta} label={featuredCta.kind === "start" ? t.cta : undefined} lang={lang} />
          </Suspense>
        ) : (
          <Link
            href="/explore"
            className="block rounded-[var(--inner-radius-pill)] bg-[var(--inner-accent)] px-6 py-4 text-center text-[16px] font-medium text-[var(--inner-accent-contrast)]"
          >
            {t.seeAll}
          </Link>
        )}
      </div>
      <p className="mt-3 text-center text-[14px] text-[var(--inner-muted)]">{t.tag}</p>

      <section id="quizzes" className="mt-12 scroll-mt-6">
        <h2 className="font-display text-[24px] text-[var(--inner-ink)]">{t.choose}</h2>
        <div className="mt-4 space-y-3">
          {configs.map((config) => (
            <QuizCard key={config.slug} slug={config.slug} name={config.name} hook={config.hook} tag={t.cardTag} />
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="font-display text-[19px] text-[var(--inner-ink)]">{m.landing.privacy}</h2>
        <ul className="mt-3 space-y-2">
          {getTrustPoints(lang).map((point) => (
            <li key={point} className="text-[15px] leading-relaxed text-[var(--inner-ink-soft)]">
              {point}
            </li>
          ))}
        </ul>
      </section>
      <PublicFooter lang={lang} />
    </Screen>
  );
}
