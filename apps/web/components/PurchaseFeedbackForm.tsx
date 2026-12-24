"use client";

import { useState } from "react";

const REASONS = ["curiosity", "free_result_accurate", "wanted_more_detail", "preview_convinced", "price_reasonable", "other"] as const;

const T = {
  en: { q: "What made you decide to unlock your report? (optional)", labels: ["Curiosity", "The free result felt accurate", "I wanted more detail", "The preview convinced me", "Price felt reasonable", "Other"], thanks: "Thanks — that helps us understand what mattered.", more: "Tell us a bit more (optional)", send: "Send", sending: "Sending…", err: "Couldn't save that — please try again." },
  es: { q: "¿Qué te hizo decidirte a desbloquear tu informe? (opcional)", labels: ["Curiosidad", "El resultado gratis acertó", "Quería más detalle", "Me convenció el adelanto", "El precio me pareció bien", "Otro motivo"], thanks: "Gracias, nos ayuda a saber qué te importó.", more: "Cuéntanos un poco más (opcional)", send: "Enviar", sending: "Enviando…", err: "No se pudo guardar. Inténtalo de nuevo." },
  pt: { q: "O que fez você decidir desbloquear seu relatório? (opcional)", labels: ["Curiosidade", "O resultado grátis acertou", "Queria mais detalhes", "A prévia me convenceu", "O preço me pareceu justo", "Outro motivo"], thanks: "Obrigado, isso nos ajuda a entender o que importou.", more: "Conte um pouco mais (opcional)", send: "Enviar", sending: "Enviando…", err: "Não foi possível salvar. Tente de novo." },
};

/** FASE 33 §PURCHASE FEEDBACK — optional, shown once right after checkout succeeds; never blocks report access. */
export function PurchaseFeedbackForm({ orderId, lang }: { orderId: string; lang: keyof typeof T }) {
  const t = T[lang];
  const [reason, setReason] = useState<string | null>(null);
  const [otherText, setOtherText] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(chosen: string, otherTextValue?: string) {
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch(`/api/orders/${orderId}/feedback`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reason: chosen, otherText: otherTextValue }),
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
    setReason(value);
    if (value !== "other") submit(value);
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
        {REASONS.map((r, i) => (
          <button
            key={r}
            type="button"
            onClick={() => choose(r)}
            className={`rounded-[var(--inner-radius-sm)] border px-3 py-2 text-[13px] ${
              reason === r
                ? "border-[var(--inner-accent)] bg-[var(--inner-accent)] text-[var(--inner-accent-contrast)]"
                : "border-[var(--inner-line)] text-[var(--inner-ink-soft)]"
            }`}
          >
            {t.labels[i]}
          </button>
        ))}
      </div>

      {reason === "other" && (
        <div className="mt-4">
          <textarea
            value={otherText}
            onChange={(e) => setOtherText(e.target.value)}
            rows={2}
            placeholder={t.more}
            className="w-full rounded-[var(--inner-radius-sm)] border border-[var(--inner-line)] bg-[var(--inner-paper)] px-3 py-2 text-[14px] text-[var(--inner-ink)]"
          />
          <button
            type="button"
            onClick={() => submit("other", otherText.trim() || undefined)}
            disabled={submitting}
            className="mt-3 rounded-[var(--inner-radius-sm)] bg-[var(--inner-accent)] px-4 py-2 text-[13px] font-medium text-[var(--inner-accent-contrast)] disabled:opacity-50"
          >
            {submitting ? t.sending : t.send}
          </button>
        </div>
      )}
      {error && <p className="mt-2 text-[13px] text-[var(--inner-accent)]">{error}</p>}
    </div>
  );
}
