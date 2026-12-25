"use client";

import { useState } from "react";
import type { getPages } from "@/lib/i18n/pages";

const CATEGORIES = ["payment", "report", "email", "technical", "content"] as const;

type Copy = Pick<ReturnType<typeof getPages>["support"], "intro" | "kind" | "kinds" | "email" | "message" | "send" | "sending" | "done" | "err">;

/** General issue form. No quiz answers are ever collected here. */
export function IssueReportForm({ t }: { t: Copy }) {
  const [category, setCategory] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const canSubmit = category !== "" && emailValid && message.trim().length > 0 && !submitting;

  async function handleSubmit() {
    if (!canSubmit) return;
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/support/ticket", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ category, email, message: message.trim() }),
      });
      if (!res.ok) throw new Error();
      setDone(true);
    } catch {
      setError(t.err);
    } finally {
      setSubmitting(false);
    }
  }

  if (done) {
    return (
      <div className="mt-10 rounded-[var(--inner-radius-lg)] border border-[var(--inner-line)] bg-[var(--inner-card)] p-5">
        <p className="text-[14px] text-[var(--inner-ink-soft)]">{t.done}</p>
      </div>
    );
  }

  return (
    <div className="mt-8">
      <p className="text-[16px] leading-relaxed text-[var(--inner-ink-soft)]">
        {t.intro}
      </p>

      <div className="mt-5 space-y-3">
        <select
          aria-label={t.kind}
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full rounded-[var(--inner-radius-md)] border border-[var(--inner-line)] bg-[var(--inner-card)] px-4 py-3 text-[16px] text-[var(--inner-ink)]"
        >
          <option value="">{t.kind}</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {t.kinds[c]}
            </option>
          ))}
        </select>
        <input
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder={t.email}
          aria-label={t.email}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-[var(--inner-radius-md)] border border-[var(--inner-line)] bg-[var(--inner-card)] px-4 py-3 text-[16px] text-[var(--inner-ink)] placeholder:text-[var(--inner-muted)]"
        />
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={4}
          placeholder={t.message}
          aria-label={t.message}
          className="w-full rounded-[var(--inner-radius-md)] border border-[var(--inner-line)] bg-[var(--inner-card)] px-4 py-3 text-[16px] text-[var(--inner-ink)] placeholder:text-[var(--inner-muted)]"
        />
        <button
          type="button"
          onClick={handleSubmit}
          disabled={!canSubmit}
          className="w-full rounded-[var(--inner-radius-pill)] bg-[var(--inner-accent)] px-5 py-4 text-[16px] font-medium text-[var(--inner-accent-contrast)] disabled:opacity-50"
        >
          {submitting ? t.sending : t.send}
        </button>
        {error && <p className="text-[13px] text-[var(--inner-accent)]">{error}</p>}
      </div>
    </div>
  );
}
