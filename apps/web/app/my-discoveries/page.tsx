import Link from "next/link";
import type { Metadata } from "next";
import { Screen } from "@inner/ui";
import { prisma } from "@inner/db";
import { getAssessmentConfig } from "@/lib/assessments";
import { readAnonymousSessionId } from "@/lib/anonymousSession";
import { rankExploreCandidates } from "@/lib/explorePersonalization";
import type { AssessmentCtaKind } from "@/lib/assessmentCtaState";
import { listQuizSlugsFor } from "@/lib/visibleQuizzes";
import { PublicFooter, PublicNav } from "@/components/PublicNav";
import { QuizCard } from "@/components/QuizCard";
import { ArtTile, profileArt, quizArt } from "@/components/Art";
import { getRequestLang } from "@/lib/i18n/lang";
import { getPages } from "@/lib/i18n/pages";

export async function generateMetadata(): Promise<Metadata> {
  return { title: getPages(await getRequestLang()).mine.title, robots: { index: false, follow: false } };
}

// Always reflects this browser's live session state (mirrors /explore's own
// reasoning) — never safe to statically prerender.
export const dynamic = "force-dynamic";

interface DiscoveryRow {
  slug: string;
  name: string;
  kind: AssessmentCtaKind;
  href: string;
  profileKey?: string;
  profileName?: string;
}

export default async function MyDiscoveriesPage() {
  const lang = await getRequestLang();
  const t = getPages(lang).mine;
  const anonymousSessionId = await readAnonymousSessionId();

  let discoveries: DiscoveryRow[] = [];
  let recommended: { slug: string; name: string; hook: string } | null = null;

  if (anonymousSessionId) {
    const sessions = await prisma.assessmentSession.findMany({
      where: { anonymousSessionId },
      orderBy: { startedAt: "desc" },
      include: { assessment: true },
    });

    // One row per discovery — the most recent session already sorts first,
    // so the first occurrence of an assessmentId is its latest attempt.
    const latestByAssessment = new Map<string, (typeof sessions)[number]>();
    for (const s of sessions) {
      if (!latestByAssessment.has(s.assessmentId)) latestByAssessment.set(s.assessmentId, s);
    }

    const completedIds = [...latestByAssessment.values()].filter((s) => s.status === "completed").map((s) => s.id);
    const entitlements = completedIds.length
      ? await prisma.entitlement.findMany({ where: { assessmentSessionId: { in: completedIds } } })
      : [];
    const reportIdBySessionId = new Map(entitlements.filter((e) => e.reportId).map((e) => [e.assessmentSessionId, e.reportId!]));

    const [configs, profileResults] = await Promise.all([
      Promise.all([...new Set(sessions.map((x) => x.sourceSlug))].map(async (slug) => [slug, await getAssessmentConfig(slug, lang)] as const)),
      prisma.profileResult.findMany({ where: { assessmentSessionId: { in: completedIds } } }),
    ]);
    const configBySlug = new Map(configs);

    discoveries = [...latestByAssessment.values()].map((x): DiscoveryRow => {
      const config = configBySlug.get(x.sourceSlug);
      const base = { slug: x.sourceSlug, name: config?.name ?? x.assessment.name };
      if (x.status === "in_progress") return { ...base, kind: "continue", href: `/${x.sourceSlug}/session/${x.id}` };
      // Abandoned: offer a fresh start rather than resuming a dead session.
      if (x.status !== "completed") return { ...base, kind: "start", href: `/${x.sourceSlug}` };
      const profileKey = profileResults.find((p) => p.assessmentSessionId === x.id)?.primaryProfileKey;
      const profileName = config?.profiles.find((p) => p.key === profileKey)?.name;
      const paid = reportIdBySessionId.has(x.id);
      return { ...base, profileKey, profileName, kind: paid ? "open_report" : "view_result", href: `/${x.sourceSlug}/session/${x.id}/${paid ? "report" : "result"}` };
    });

    const publishedSlugs = await listQuizSlugsFor(lang);
    const ranked = await rankExploreCandidates({ anonymousSessionId, publishedSlugs });
    const topCandidate = ranked.find((r) => !r.completed && r.relevanceScore > 0);
    if (topCandidate) {
      const config = await getAssessmentConfig(topCandidate.slug, lang);
      if (config) recommended = { slug: config.slug, name: config.name, hook: config.hook };
    }
  }

  const box = "flex items-center gap-4 rounded-[var(--inner-radius-lg)] border border-[var(--inner-line)] bg-[var(--inner-card)] p-3 pr-4";
  return (
    <Screen align="top" eyebrow={<PublicNav lang={lang} />}>
      <h1 className="font-display text-[30px] leading-tight text-[var(--inner-ink)]">{t.title}</h1>

      {discoveries.length === 0 ? (
        <div className="mt-6">
          <p className="text-[17px] leading-relaxed text-[var(--inner-ink-soft)]">{t.empty}</p>
          <Link
            href="/explore"
            className="mt-6 block rounded-[var(--inner-radius-pill)] bg-[var(--inner-accent)] px-6 py-4 text-center text-[16px] font-medium text-[var(--inner-accent-contrast)]"
          >
            {t.emptyCta}
          </Link>
        </div>
      ) : (
        <div className="mt-6 space-y-3">
          {discoveries.map((d) => (
            <Link key={d.slug} href={d.href} className={box}>
              <ArtTile piece={d.profileKey ? profileArt(d.profileKey) : quizArt(d.slug)} className="h-[92px] w-[84px] shrink-0 rounded-[var(--inner-radius-md)]" />
              <div className="min-w-0 flex-1">
                <p className="text-[13px] text-[var(--inner-muted)]">
                  {d.profileName ? d.name : d.kind === "continue" ? t.status.continue : d.kind === "start" ? t.status.start : t.status.done}
                </p>
                <h2 className="font-display text-[20px] leading-tight text-[var(--inner-ink)]">{d.profileName ?? d.name}</h2>
                <p className="mt-2 text-[15px] font-medium text-[var(--inner-accent)]">{t.cta[d.kind]}</p>
              </div>
            </Link>
          ))}
        </div>
      )}

      {recommended && (
        <section className="mt-10">
          <h2 className="font-display text-[24px] text-[var(--inner-ink)]">{t.next}</h2>
          <div className="mt-4">
            <QuizCard slug={recommended.slug} name={recommended.name} hook={recommended.hook} tag={t.go} />
          </div>
        </section>
      )}

      <p className="mt-10 text-[16px] text-[var(--inner-ink-soft)]">{t.other}</p>
      <Link href="/access" className="flex min-h-[44px] items-center text-[16px] font-medium text-[var(--inner-accent)] underline underline-offset-4">
        {t.otherCta}
      </Link>
      <PublicFooter lang={lang} />
    </Screen>
  );
}
