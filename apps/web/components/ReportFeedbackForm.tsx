"use client";

import { useState } from "react";

const RATINGS = ["very_accurate", "mostly_accurate", "somewhat_accurate", "not_very_accurate", "not_accurate"] as const;

const T = {
  en: { q: "Did this feel accurate to you?", labels: ["Very accurate", "Mostly accurate", "Somewhat accurate", "Not very accurate", "Not accurate"], thanks: "Thank you — that helps us improve future reports.", what: "What felt most accurate? (optional)", send: "Send feedback", sending: "Sending…", err: "Couldn't save your feedback — please try again." },
  es: { q: "¿Te has visto reflejado en este informe?", labels: ["Muchísimo", "Bastante", "Algo", "Poco", "Nada"], thanks: "Gracias, nos ayuda a mejorar los próximos informes.", what: "¿Qué es lo que más ha acertado? (opcional)", send: "Enviar opinión", sending: "Enviando…", err: "No se pudo guardar tu opinión. Inténtalo de nuevo." },
  pt: { q: "Você se viu neste relatório?", labels: ["Muito", "Bastante", "Um pouco", "Quase nada", "Nada"], thanks: "Obrigado, isso nos ajuda a melhorar os próximos relatórios.", what: "O que mais acertou? (opcional)", send: "Enviar opinião", sending: "Enviando…", err: "Não foi possível salvar sua opinião. Tente de novo." },
};

/** FASE 32 §FEEDBACK — always optional, never blocks or gates anything else on the report page. */
export function ReportFeedbackForm({ reportId, lang }: { reportId: string; lang: keyof typeof T }) {
  const t = T[lang];
  const [rating, setRating] = useState<string | null>(null);
  const [comment, setComment] = useState("");
  const [showComment, setShowComment] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(chosen: string, commentText?: string) {
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch(`/api/reports/${reportId}/feedback`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rating: chosen, comment: commentText }),
      });
      if (!res.ok) throw new Error(t.err);
      setSubmitted(true);
    } catch {
      setError(t.err);
    } finally {
      setSubmitting(false);
    }
  }

  function choose(value: string) {
    setRating(value);
    setShowComment(true);
  }

  if (submitted) {
    return (
      <div className="rounded-[var(--inner-radius-lg)] border border-[var(--inner-line)] bg-[var(--inner-card)] p-5">
        <p className="text-[14px] text-[var(--inner-ink-soft)]">{t.thanks}</p>
      </div>
    );
  }

  return (
    <div className="rounded-[var(--inner-radius-lg)] border border-[var(--inner-line)] bg-[var(--inner-card)] p-5">
      <p className="text-[14px] font-medium text-[var(--inner-ink)]">{t.q}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {RATINGS.map((r, i) => (
          <button
            key={r}
            type="button"
            onClick={() => choose(r)}
            className={`rounded-[var(--inner-radius-sm)] border px-3 py-2 text-[13px] ${
              rating === r
                ? "border-[var(--inner-accent)] bg-[var(--inner-accent)] text-[var(--inner-accent-contrast)]"
                : "border-[var(--inner-line)] text-[var(--inner-ink-soft)]"
            }`}
          >
            {t.labels[i]}
          </button>
        ))}
      </div>

      {showComment && rating && (
        <div className="mt-4">
          <label htmlFor="feedback-comment" className="mb-2 block text-[13px] text-[var(--inner-ink-soft)]">
            {t.what}
          </label>
          <textarea
            id="feedback-comment"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            rows={3}
            className="w-full rounded-[var(--inner-radius-sm)] border border-[var(--inner-line)] bg-[var(--inner-paper)] px-3 py-2 text-[14px] text-[var(--inner-ink)]"
          />
          <button
            type="button"
            onClick={() => submit(rating, comment.trim() || undefined)}
            disabled={submitting}
            className="mt-3 rounded-[var(--inner-radius-sm)] bg-[var(--inner-accent)] px-4 py-2 text-[13px] font-medium text-[var(--inner-accent-contrast)] disabled:opacity-50"
          >
            {submitting ? t.sending : t.send}
          </button>
          {error && <p className="mt-2 text-[13px] text-[var(--inner-accent)]">{error}</p>}
        </div>
      )}
    </div>
  );
}
