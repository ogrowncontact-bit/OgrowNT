import { Suspense } from "react";
import { HeartCircles } from "@/components/HeartCircles";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Screen } from "@inner/ui";
import { prisma } from "@inner/db";
import { getAssessmentConfig, listPublishedSlugs } from "@/lib/assessments";
import { getTrustPoints } from "@/lib/landingContent";
import { PublicNav } from "@/components/PublicNav";
import { EXPLORE_CATEGORIES, categoryForSlug } from "@/lib/exploreCategories";
import { AssessmentCTA } from "@/components/landing/AssessmentCTA";
import { getAssessmentCtaState } from "@/lib/assessmentCtaState";
import { readAnonymousSessionId } from "@/lib/anonymousSession";
import { socialStartHref, type SearchParams } from "@/lib/socialEntry";
import { getRequestLang, type Lang } from "@/lib/i18n/lang";
import { getMessages } from "@/lib/i18n/messages";
import { hasTranslation } from "@/lib/i18n/content";

const CATEGORY_LABELS: Record<Lang, Record<string, string>> = {
  en: {},
  pt: { Relationships: "Relacionamentos", Connection: "Conexão", Communication: "Comunicação", "Self Discovery": "Autoconhecimento", Decision: "Decisões" },
  es: { Relationships: "Relaciones", Connection: "Conexión", Communication: "Comunicación", "Self Discovery": "Autoconocimiento", Decision: "Decisiones" },
};

/** The quiz the homepage starts in one tap — the most-taken one. */
const FEATURED_SLUG = "love";

const HOME: Record<Lang, { title: string; body: string; cta: string; seeAll: string; choose: string; tag: string; how: string; steps: string[] }> = {
  en: {
    title: "How do you really love? Find out in 5 minutes.",
    body: "Short, free quizzes that reveal the patterns behind how you love, trust and connect. No account needed — your result appears instantly.",
    cta: "Start the Free Love Quiz",
    seeAll: "See all quizzes",
    choose: "All quizzes",
    tag: "Free · 5 min · instant result",
    how: "How it works",
    steps: ["Pick a quiz", "Answer short questions that adapt to you", "See your result right away — free", "Unlock the full report if you want to go deeper"],
  },
  pt: {
    title: "Como você ama de verdade? Descubra em 5 minutos.",
    body: "Quizzes curtos e grátis que revelam os padrões por trás do jeito que você ama, confia e se conecta. Sem cadastro — seu resultado aparece na hora.",
    cta: "Fazer o Quiz do Amor Grátis",
    seeAll: "Ver todos os quizzes",
    choose: "Todos os quizzes",
    tag: "Grátis · 5 min · resultado na hora",
    how: "Como funciona",
    steps: ["Escolha um quiz", "Responda perguntas curtas que se adaptam a você", "Veja seu resultado na hora — grátis", "Desbloqueie o relatório completo se quiser ir mais fundo"],
  },
  es: {
    title: "¿Cómo amas de verdad? Descúbrelo en 5 minutos.",
    body: "Tests breves y gratis que revelan los patrones detrás de cómo amas, confías y conectas. Sin registro — tu resultado aparece al momento.",
    cta: "Hacer el Test del Amor Gratis",
    seeAll: "Ver todos los tests",
    choose: "Todos los tests",
    tag: "Gratis · 5 min · resultado al instante",
    how: "Cómo funciona",
    steps: ["Elige un test", "Responde preguntas breves que se adaptan a ti", "Ve tu resultado al momento — gratis", "Desbloquea el informe completo si quieres profundizar"],
  },
};

// The deliberate full-catalog surface stays at /explore
// (docs/ARCHITECTURE.md — Progressive Discovery / Explore Mode); this
// homepage introduces the platform and surfaces the live catalog directly,
// without singling out any one experience as "the" flagship.
//
// Forced dynamic for the same reason /explore is: a fixed-path route that
// reads the catalog needs to reflect newly published experiences
// immediately, not just at the next build.
export const dynamic = "force-dynamic";

export default async function Home({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const slugs = await listPublishedSlugs();
  // Visitors from our Instagram/Pinterest go straight into the featured quiz.
  if (slugs.includes(FEATURED_SLUG)) {
    const directHref = await socialStartHref(FEATURED_SLUG, await searchParams);
    if (directHref) redirect(directHref);
  }
  const configs = (await Promise.all(slugs.map((slug) => getAssessmentConfig(slug)))).filter(
    (c): c is NonNullable<typeof c> => c !== null
  );
  const requestLang = await getRequestLang();
  // Translated quizzes first for non-English visitors.
  configs.sort((a, b) => Number(hasTranslation(b.slug, requestLang)) - Number(hasTranslation(a.slug, requestLang)) || a.name.localeCompare(b.name));
  const lang: Lang = hasTranslation(FEATURED_SLUG, requestLang) ? requestLang : "en";
  const t = HOME[lang];

  const [featured, anonymousSessionId] = await Promise.all([
    prisma.assessment.findUnique({ where: { slug: FEATURED_SLUG }, select: { id: true, status: true } }),
    readAnonymousSessionId(),
  ]);
  const featuredCta =
    featured && featured.status === "published"
      ? await getAssessmentCtaState({ anonymousSessionId, slug: FEATURED_SLUG, assessmentId: featured.id })
      : null;

  return (
    <Screen align="top" eyebrow={<PublicNav lang={lang} />}>
      <HeartCircles className="mb-4" />
      <h1 className="font-display text-[34px] leading-[1.15] text-[var(--inner-ink)]">{t.title}</h1>
      <p className="mt-5 text-[18px] leading-relaxed text-[var(--inner-ink-soft)]">{t.body}</p>
      <div className="mt-8">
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
      <p className="mt-3 text-center text-[13px] text-[var(--inner-muted)]">{t.tag}</p>
      <a href="#quizzes" className="mt-4 block text-center text-[14px] font-medium text-[var(--inner-ink)] underline underline-offset-4">
        {t.seeAll} ↓
      </a>

      {configs.length > 0 && (
        <section id="quizzes" className="mt-14 scroll-mt-6">
          <h2 className="font-display text-[13px] font-medium uppercase tracking-[0.15em] text-[var(--inner-muted)]">
            {t.choose}
          </h2>
          <div className="mt-4 space-y-6">
            {EXPLORE_CATEGORIES.map((category) => {
              const inCategory = configs.filter((c) => categoryForSlug(c.slug) === category);
              if (inCategory.length === 0) return null;
              return (
                <div key={category}>
                  <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.15em] text-[var(--inner-muted)]">{CATEGORY_LABELS[lang][category] ?? category}</p>
                  <div className="space-y-3">
                    {inCategory.map((config) => (
                      <Link
                        key={config.slug}
                        href={`/${config.slug}`}
                        className="block rounded-[var(--inner-radius-lg)] border border-[var(--inner-line)] bg-[var(--inner-card)] p-5"
                      >
                        <h3 className="font-display text-[19px] text-[var(--inner-ink)]">{config.name}</h3>
                        <p className="mt-2 text-[14px] leading-relaxed text-[var(--inner-ink-soft)]">{config.hook}</p>
                        <p className="mt-3 text-[12px] font-medium text-[var(--inner-accent)]">{t.tag} →</p>
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      <section className="mt-14">
        <h2 className="font-display text-[13px] font-medium uppercase tracking-[0.15em] text-[var(--inner-muted)]">{t.how}</h2>
        <ol className="mt-4 space-y-3">
          {t.steps.map((step, i) => (
            <li key={step} className="flex items-start gap-3 text-[15px] leading-relaxed text-[var(--inner-ink-soft)]">
              <span
                aria-hidden
                className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--inner-card)] text-[11px] font-medium text-[var(--inner-ink)]"
              >
                {i + 1}
              </span>
              {step}
            </li>
          ))}
        </ol>
      </section>

      <section className="mb-8 mt-14">
        <h2 className="font-display text-[13px] font-medium uppercase tracking-[0.15em] text-[var(--inner-muted)]">{getMessages(lang).landing.privacy}</h2>
        <ul className="mt-4 space-y-2">
          {getTrustPoints(lang).map((point) => (
            <li key={point} className="text-[14px] leading-relaxed text-[var(--inner-ink-soft)]">
              {point}
            </li>
          ))}
        </ul>
      </section>
    </Screen>
  );
}
