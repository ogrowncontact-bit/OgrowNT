import Link from "next/link";
import { getSiteUrl } from "@/lib/siteUrl";
import { notFound, redirect } from "next/navigation";
import { prisma } from "@inner/db";
import { Screen, Button } from "@inner/ui";
import { dimensionPool } from "@inner/content/dimensions";
import { buildPracticalGuide, type EnrichedInsight } from "@inner/ai";
import type { TensionResult } from "@inner/assessment-engine";
import { getAssessmentConfig } from "@/lib/assessments";
import { readAnonymousSessionId } from "@/lib/anonymousSession";
import { track } from "@/lib/analytics";
import { formatPrice } from "@/lib/money";
import { ShareResultButton } from "@/components/ShareResultButton";
import { getQuizLang, localizedDimensionLabel } from "@/lib/i18n/content";
import { getMessages } from "@/lib/i18n/messages";
import { getDiscoveryPoints, getPremiumPreviewItems } from "@/lib/landingContent";
import { taglineFor } from "@/lib/taglines";
import { ArtTile, profileArt } from "@/components/Art";
import { TeaserCard, opening } from "@/components/TeaserCard";
import { LockedSections } from "@/components/LockedSections";

const dimensionLabels = Object.fromEntries(dimensionPool.map((d) => [d.key, d.label]));

export default async function ResultPage({ params }: { params: Promise<{ slug: string; id: string }> }) {
  const { slug, id } = await params;

  const anonymousSessionId = await readAnonymousSessionId();
  if (!anonymousSessionId) redirect(`/${slug}`);

  const session = await prisma.assessmentSession.findUnique({ where: { id } });
  if (!session || session.anonymousSessionId !== anonymousSessionId) notFound();
  if (session.status !== "completed") redirect(`/${slug}/session/${id}`);

  const config = await getAssessmentConfig(session.sourceSlug);
  if (!config) notFound();
  const lang = await getQuizLang(session.sourceSlug);
  const m = getMessages(lang).result;

  const profileResult = await prisma.profileResult.findUnique({ where: { assessmentSessionId: id } });
  if (!profileResult) notFound();

  const primary = config.profiles.find((p) => p.key === profileResult.primaryProfileKey);
  if (!primary) notFound();

  // Profile AI's narration of the already-decided profile, when available (Phase 2) —
  // falls back to the assessment's static template copy otherwise. AI is never the
  // only source of this screen's content. See docs/ARCHITECTURE.md §6.
  const aiNotes = profileResult.aiSemanticNotes as { insight?: string; aiGenerated?: boolean; insights?: EnrichedInsight[] } | null;
  const insightText = aiNotes?.insight || config.freeResultTemplate.insightIntro;
  const observations = (aiNotes?.insights ?? []).slice(0, 3);

  const tensions = (profileResult.tensions as TensionResult[] | null) ?? [];
  const topTension = [...tensions].sort((a, b) => b.strength - a.strength)[0];

  const dimensionScoreRows = await prisma.dimensionScore.findMany({ where: { assessmentSessionId: id } });

  const shareTitle = config.shareTemplate?.shareTitleTemplate ?? m.shareFallbackTitle;
  const shareText = (config.shareTemplate?.shareTextTemplate ?? m.shareFallbackText).replace(
    "{{profileName}}",
    primary.name
  );

  // "Unlock" goes straight to checkout: the paywall and report-preview pages
  // in between lost buyers. The paywall now only serves failed payments.
  const checkoutHref = `/${slug}/session/${id}/checkout`;
  const price = config.pricing.individual;

  await track({ anonymousSessionId, eventName: "free_result_viewed", assessmentId: session.assessmentId });

  const art = profileArt(primary.key);
  const tagline = taglineFor(session.sourceSlug, primary.key, lang);
  const guide = buildPracticalGuide({
    assessmentSlug: session.sourceSlug,
    language: lang,
    dimensionScores: Object.fromEntries(dimensionScoreRows.map((d) => [d.dimensionKey, d.normalizedScore])),
  });
  const labelOf = (key: string) => localizedDimensionLabel(config.slug, lang, key, dimensionLabels[key] ?? key);
  const byScore = [...dimensionScoreRows].sort((a, b) => b.normalizedScore - a.normalizedScore);
  const highest = byScore[0];
  const lowest = byScore[byScore.length - 1];
  const showContrast = !!highest && !!lowest && highest.normalizedScore - lowest.normalizedScore >= 15;
  const unlock = getMessages(lang).paywallUnlock;
  const H2 = "font-display text-[24px] leading-tight text-[var(--inner-ink)]";
  const CARD = "rounded-[var(--inner-radius-lg)] border border-[var(--inner-line)] bg-[var(--inner-card)] p-5";

  return (
    <Screen
      align="top"
      footer={
        <Link href={checkoutHref}>
          <Button>{price ? getMessages(lang).preview.unlock(formatPrice(price.amountCents, price.currency, lang)) : m.unlock}</Button>
        </Link>
      }
    >
      <ArtTile piece={art} className="-mx-6 -mt-8 h-[230px]" />
      <p className="mt-6 text-[15px] text-[var(--inner-muted)]">{config.freeResultTemplate.headline}</p>
      <h1 className="mt-1 font-display text-[34px] leading-[1.12] text-[var(--inner-ink)]">{primary.name}</h1>
      {tagline && <p className="mt-2 text-[19px] leading-snug text-[var(--inner-accent)]">{tagline}</p>}
      <p className="mt-5 text-[17px] leading-relaxed text-[var(--inner-ink-soft)]">{primary.descriptionTemplate}</p>

      {guide[0] ? (
        <section className="mt-10">
          <h2 className={H2}>{m.rings}</h2>
          <div className={`mt-4 ${CARD}`}>
            <h3 className="font-display text-[19px] leading-snug text-[var(--inner-ink)]">{guide[0].title}</h3>
            <p className="mt-2 text-[17px] leading-relaxed text-[var(--inner-ink)]">{guide[0].scene}</p>
            <p className="mt-3 text-[17px] leading-relaxed text-[var(--inner-ink-soft)]">{guide[0].inside}</p>
          </div>
        </section>
      ) : (
        <>
          <div className={`mt-8 ${CARD}`}>
            <p className="text-[17px] leading-relaxed text-[var(--inner-ink-soft)]">{insightText}</p>
          </div>
          {observations.length > 0 && (
            <section className="mt-10">
              <h2 className={H2}>{m.noticed}</h2>
              <ul className="mt-4 space-y-3">
                {observations.map((observation, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span aria-hidden className="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--inner-accent)]" />
                    <span className="text-[17px] leading-relaxed text-[var(--inner-ink-soft)]">{observation.text}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </>
      )}

      {(topTension || showContrast) && (
        <section className="mt-10">
          <h2 className={H2}>{m.surprise}</h2>
          {showContrast && (
            <div className="mt-4 space-y-3">
              {[highest, lowest].map((d) => (
                <div key={d.dimensionKey}>
                  <div className="flex items-baseline justify-between text-[16px] text-[var(--inner-ink)]">
                    <span>{labelOf(d.dimensionKey)}</span>
                    <span className="tabular-nums text-[var(--inner-muted)]">{Math.round(d.normalizedScore)}</span>
                  </div>
                  <span aria-hidden className="mt-1 block h-3 overflow-hidden rounded-full bg-[var(--inner-line)]">
                    <span className="block h-full rounded-full bg-[var(--inner-accent)]" style={{ width: `${Math.max(4, Math.min(100, Math.round(d.normalizedScore)))}%` }} />
                  </span>
                </div>
              ))}
            </div>
          )}
          <p className="mt-4 text-[17px] leading-relaxed text-[var(--inner-ink-soft)]">
            {topTension ? m.tensionBody(topTension.label) : m.contrast(labelOf(highest.dimensionKey), labelOf(lowest.dimensionKey))}
          </p>
        </section>
      )}

      <section className="mt-10">
        <h2 className={H2}>{m.inside}</h2>
        {guide.length >= 3 ? (
          <div className="mt-4 space-y-3">
            <TeaserCard title={m.sayIt} opening={`«${opening(guide[0].phrase, 4)}`} href={checkoutHref} unlock={unlock} />
            <TeaserCard title={guide[1].title} opening={opening(guide[1].scene, 12)} href={checkoutHref} unlock={unlock} />
            <TeaserCard title={guide[2].title} opening={opening(guide[2].scene, 12)} href={checkoutHref} unlock={unlock} />
            <TeaserCard title={m.plan} opening={`1. ${opening(guide[0].action, 6)}`} href={checkoutHref} unlock={unlock} />
          </div>
        ) : (
          <div className="mt-4">
            <LockedSections titles={getPremiumPreviewItems(config, lang)} lang={lang} href={checkoutHref} max={3} />
          </div>
        )}
        {guide.length >= 3 && (
          <>
            <p className="mt-6 text-[16px] font-medium text-[var(--inner-ink)]">{m.more}</p>
            <ul className="mt-2 space-y-1.5">
              {getDiscoveryPoints(config).map((point) => (
                <li key={point.title} className="text-[16px] leading-relaxed text-[var(--inner-ink-soft)]">
                  {point.title}
                </li>
              ))}
            </ul>
          </>
        )}
      </section>

      <div className="mt-10 flex flex-col items-start gap-1">
        <ShareResultButton shareTitle={shareTitle} shareText={shareText} shareUrl={`${getSiteUrl()}/${slug}?lang=${lang}&utm_source=share&utm_medium=friend`} label={m.share} copiedLabel={m.copied} />
        <a
          href={`/api/share-card/${id}?lang=${lang}`}
          download={`inner-${slug}.png`}
          className="flex min-h-[48px] items-center text-[16px] font-medium text-[var(--inner-ink-soft)] underline underline-offset-4"
        >
          {m.storyCard}
        </a>
      </div>
    </Screen>
  );
}
