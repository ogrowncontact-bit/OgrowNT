import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { prisma } from "@inner/db";
import { getAssessmentConfig } from "@/lib/assessments";
import { AssessmentLandingTemplate } from "@/components/AssessmentLandingTemplate";
import { getFaqItems, getLandingContentOverrides } from "@/lib/landingContent";
import { getAssessmentCtaState } from "@/lib/assessmentCtaState";
import { readAnonymousSessionId } from "@/lib/anonymousSession";
import { getSiteUrl } from "@/lib/siteUrl";
import { getContentOverlay, getQuizLang } from "@/lib/i18n/content";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const config = await getAssessmentConfig(slug);
  if (!config) return {};
  const lang = await getQuizLang(slug);
  const landingContent = await getLandingContentOverrides(slug);
  const overlay = getContentOverlay(slug, lang);
  const title = (lang === "en" ? landingContent.headline?.trim() : overlay?.landingHeadline) || config.name;
  const description = (lang === "en" ? landingContent.subheadline?.trim() : overlay?.landingSubheadline) || config.hook;
  const url = `${getSiteUrl()}/${slug}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function ExperienceLanding({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { slug } = await params;
  const fromBio = (await searchParams).utm_medium === "bio";
  const config = await getAssessmentConfig(slug);
  if (!config) notFound();

  const lang = await getQuizLang(slug);
  const [assessment, landingContent, anonymousSessionId] = await Promise.all([
    prisma.assessment.findUnique({ where: { slug }, select: { id: true } }),
    getLandingContentOverrides(slug),
    readAnonymousSessionId(),
  ]);
  if (!assessment) notFound();

  const ctaState = await getAssessmentCtaState({ anonymousSessionId, slug, assessmentId: assessment.id });

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: getFaqItems(config, landingContent.extraFaqItems, lang).map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      {/* The Instagram bio holds one link (to this quiz), while some videos ask people to pick the jealousy test. */}
      {fromBio && slug === "love" && lang === "es" && (
        <a
          href="/celos"
          className="flex min-h-[48px] items-center justify-center gap-2 bg-[var(--inner-accent)] px-4 text-center text-[15px] font-semibold text-white"
        >
          ¿Vienes por el Test de celos? Ábrelo aquí →
        </a>
      )}
      <AssessmentLandingTemplate
        slug={slug}
        assessmentId={assessment.id}
        config={config}
        landingContent={landingContent}
        ctaState={ctaState}
        lang={lang}
      />
    </>
  );
}
