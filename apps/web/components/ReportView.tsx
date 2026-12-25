import type { PracticalGuideItem, ReportDocument, ReportDocumentSection } from "@inner/ai";
import { ArtTile, profileArt } from "@/components/Art";

const REPORT_UI: Record<string, { full: string; dims: string; dimsNote: string }> = {
  en: { full: "Full Report", dims: "Your Dimensions", dimsNote: "Relative pattern based on your responses — not a clinical measurement." },
  pt: { full: "Relatório Completo", dims: "Suas Dimensões", dimsNote: "Padrão relativo com base nas suas respostas — não é uma medição clínica." },
  es: { full: "Informe Completo", dims: "Tus Dimensiones", dimsNote: "Patrón relativo según tus respuestas — no es una medición clínica." },
};

/** Same rule as cleanModelText in @inner/ai, applied on display so reports already sold are fixed too. */
const clean = (text: string) => text.replace(/\*\*/g, "").replace(/^[\s:>#*•–—-]+/, "");

const GUIDE_UI = {
  title: "Situaciones que probablemente vives",
  intro: "Elegidas por lo más marcado en tus respuestas. En cada una: qué te pasa, qué probar y qué decir.",
  inside: "Qué te pasa",
  tryThis: "Qué probar",
  phrase: "Qué puedes decir",
  plan: "Tu plan para esta semana",
  planIntro: "Pequeño a propósito. Con hacer uno ya has empezado.",
};

interface ReportViewProps {
  profileKey?: string;
  tagline?: string;
  /** The person's own situations (Spanish only for now); empty hides the block. */
  guide?: PracticalGuideItem[];
  assessmentLabel: string;
  document: ReportDocument;
  /**
   * Left to the caller rather than rendered here: the web page tracks a
   * click (RecommendationLink) and recomputes the recommendation live so
   * "already completed" filtering stays fresh, while a PDF-preview caller
   * can pass nothing or a static block built from document.recommendation
   * (the generation-time snapshot). Positioned right before the closing
   * section, matching the report's existing layout.
   */
  recommendationSlot?: React.ReactNode;
}

export const CARD = "rounded-[var(--inner-radius-lg)] border border-[var(--inner-line)] bg-[var(--inner-card)] p-6";

/**
 * The single renderer both the web report page and (via packages/pdf's
 * template, which mirrors this component's structure in server-rendered
 * HTML rather than React) the PDF consume — see docs/ARCHITECTURE.md §7's
 * "Do not create separate logic for web report and PDF report." Sections
 * are rendered in their authored order; each gets a visual treatment based
 * on its `role` rather than the document repeating the same observation
 * once as a teaser and again as a dedicated section.
 */
export function ReportView({ assessmentLabel, document, recommendationSlot, profileKey, tagline, guide = [] }: ReportViewProps) {
  const nonSignatureSections = document.sections.filter((s) => s.role !== "signature");
  const reflectionSection = nonSignatureSections.find((s) => s.role === "reflection");
  const otherSections = nonSignatureSections.filter((s) => s !== reflectionSection);
  const closingSection = otherSections.find((s) => s.role === "closing");
  const bodySections = otherSections.filter((s) => s !== closingSection);
  const ui = REPORT_UI[document.meta?.language ?? "en"] ?? REPORT_UI.en;

  return (
    <div>
      {profileKey && <ArtTile piece={profileArt(profileKey)} className="mb-5 h-[200px] rounded-[var(--inner-radius-lg)]" />}
      <p className="text-[15px] text-[var(--inner-muted)]">{assessmentLabel} · {ui.full}</p>
      <h1 className="mt-1 font-display text-[34px] leading-[1.12] text-[var(--inner-ink)]">{document.profile.name}</h1>
      {tagline && <p className="mt-2 text-[19px] leading-snug text-[var(--inner-accent)]">{tagline}</p>}

      <p className="mt-5 text-[18px] leading-relaxed text-[var(--inner-ink)]">{clean(document.summary)}</p>

      {document.dimensions.length > 0 && (
        <div className="mt-10">
          <h2 className="mb-1 font-display text-[24px] text-[var(--inner-ink)]">{ui.dims}</h2>
          <p className="mb-5 text-[14px] text-[var(--inner-muted)]">{ui.dimsNote}</p>
          <div className="space-y-3">
            {[...document.dimensions]
              .sort((a, b) => b.normalized - a.normalized)
              .map((d) => (
                <div key={d.key} className="flex items-center gap-3">
                  <span className="w-32 shrink-0 text-[15px] leading-tight text-[var(--inner-ink)]">{d.label}</span>
                  <span className="h-2 flex-1 overflow-hidden rounded-full bg-[var(--inner-line)]">
                    <span className="block h-full rounded-full bg-[var(--inner-accent)]" style={{ width: `${Math.max(0, Math.min(100, Math.round(d.normalized)))}%` }} />
                  </span>
                  <span className="w-8 shrink-0 text-right text-[13px] tabular-nums text-[var(--inner-muted)]">{Math.round(d.normalized)}</span>
                </div>
              ))}
          </div>
        </div>
      )}

      <div className="mt-12 space-y-9">
        {bodySections.map((section) => (
          <ReportSectionBlock key={section.key} section={section} />
        ))}
      </div>

      {guide.length > 0 && (
        <>
          <section className="mt-12">
            <h2 className="font-display text-[24px] leading-tight text-[var(--inner-ink)]">{GUIDE_UI.title}</h2>
            <p className="mt-2 text-[16px] leading-relaxed text-[var(--inner-ink-soft)]">{GUIDE_UI.intro}</p>
            <div className="mt-5 space-y-4">
              {guide.map((g) => (
                <article key={g.dimensionKey} className={`${CARD} break-inside-avoid !p-5`}>
                  <h3 className="font-display text-[20px] leading-snug text-[var(--inner-ink)]">{g.title}</h3>
                  <p className="mt-2 text-[17px] leading-relaxed text-[var(--inner-ink)]">{g.scene}</p>
                  <h4 className="mt-4 text-[15px] font-semibold text-[var(--inner-ink)]">{GUIDE_UI.inside}</h4>
                  <p className="mt-1 text-[16px] leading-relaxed text-[var(--inner-ink-soft)]">{g.inside}</p>
                  <h4 className="mt-4 text-[15px] font-semibold text-[var(--inner-ink)]">{GUIDE_UI.tryThis}</h4>
                  <p className="mt-1 text-[16px] leading-relaxed text-[var(--inner-ink-soft)]">{g.tryThis}</p>
                  <h4 className="mt-4 text-[15px] font-semibold text-[var(--inner-ink)]">{GUIDE_UI.phrase}</h4>
                  <p className="mt-2 rounded-[var(--inner-radius-md)] bg-[var(--inner-paper-dim)] px-4 py-3 text-[17px] leading-relaxed text-[var(--inner-ink)]">«{g.phrase}»</p>
                </article>
              ))}
            </div>
          </section>
          <section className="mt-12 break-inside-avoid">
            <h2 className="font-display text-[24px] leading-tight text-[var(--inner-ink)]">{GUIDE_UI.plan}</h2>
            <p className="mt-2 text-[16px] leading-relaxed text-[var(--inner-ink-soft)]">{GUIDE_UI.planIntro}</p>
            <ol className="mt-4 space-y-3">
              {guide.slice(0, 3).map((g, i) => (
                <li key={g.dimensionKey} className="flex gap-3">
                  <span aria-hidden className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--inner-accent)] text-[15px] font-semibold text-[var(--inner-accent-contrast)]">{i + 1}</span>
                  <span className="pt-0.5 text-[17px] leading-relaxed text-[var(--inner-ink)]">{g.action}</span>
                </li>
              ))}
            </ol>
          </section>
        </>
      )}

      {reflectionSection && (
        <div className="mt-10">
          <h2 className="font-display text-[24px] text-[var(--inner-ink)]">{reflectionSection.title}</h2>
          {reflectionSection.body && document.reflectionQuestions.length === 0 && <p className="mt-2 text-[17px] leading-relaxed text-[var(--inner-ink-soft)]">{clean(reflectionSection.body)}</p>}
          {document.reflectionQuestions.length > 0 && (
            <ol className="mt-4 space-y-3">
              {document.reflectionQuestions.map((q, i) => (
                <li key={i} className="flex gap-3 text-[17px] leading-relaxed text-[var(--inner-ink)]">
                  <span className="text-[var(--inner-accent)]">{i + 1}.</span>
                  <span>{clean(q)}</span>
                </li>
              ))}
            </ol>
          )}
        </div>
      )}

      {recommendationSlot}

      {closingSection && (
        <div className={`${CARD} mt-10 bg-[var(--inner-paper)]`}>
          <p className="text-[17px] leading-relaxed text-[var(--inner-ink-soft)]">{clean(closingSection.body)}</p>
        </div>
      )}
    </div>
  );
}

function ReportSectionBlock({ section }: { section: ReportDocumentSection }) {
  const boxed = section.role === "core_pattern" || section.role === "tension";
  return (
    <section className={boxed ? "rounded-[var(--inner-radius-lg)] bg-[var(--inner-paper-dim)] p-5" : ""}>
      <h2 className="font-display text-[22px] leading-snug text-[var(--inner-ink)]">{section.title}</h2>
      <p className="mt-2 text-[17px] leading-relaxed text-[var(--inner-ink-soft)]">{clean(section.body)}</p>
    </section>
  );
}
