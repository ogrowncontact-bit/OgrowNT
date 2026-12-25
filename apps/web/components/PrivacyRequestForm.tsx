"use client";

import { useState } from "react";
import { Screen, Button } from "@inner/ui";
import type { getPages } from "@/lib/i18n/pages";

export function PrivacyRequestForm({ t }: { t: ReturnType<typeof getPages>["privacyForm"] }) {
  const [email, setEmail] = useState("");
  const [action, setAction] = useState<"export" | "delete">("export");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  async function handleSubmit() {
    if (!emailValid || submitting) return;
    setSubmitting(true);
    try {
      await fetch("/api/privacy/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, action }),
      });
      setDone(true);
    } finally {
      setSubmitting(false);
    }
  }

  if (done) {
    return (
      <Screen>
        <h1 className="font-display text-[24px] text-[var(--inner-ink)]">{t.doneTitle}</h1>
        <p className="mt-3 text-[15px] text-[var(--inner-ink-soft)]">
          {t.done}
        </p>
      </Screen>
    );
  }

  return (
    <Screen
      footer={
        <Button onClick={handleSubmit} disabled={!emailValid || submitting}>
          {submitting ? "..." : t.send}
        </Button>
      }
    >
      <h1 className="font-display text-[26px] leading-snug text-[var(--inner-ink)]">{t.title}</h1>
      <p className="mt-3 text-[15px] leading-relaxed text-[var(--inner-ink-soft)]">
        {t.intro}
      </p>

      <div className="mt-8">
        <label htmlFor="privacy-email" className="sr-only">
          Email
        </label>
        <input
          id="privacy-email"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-[var(--inner-radius-md)] border border-[var(--inner-line)] bg-[var(--inner-card)] px-4 py-4 text-[16px] text-[var(--inner-ink)] placeholder:text-[var(--inner-muted)] focus:border-[var(--inner-accent)] focus:outline-none"
        />

        <div role="radiogroup" aria-label={t.legend} className="mt-5 flex gap-3">
          <label className="flex flex-1 items-center gap-2 rounded-[var(--inner-radius-md)] border border-[var(--inner-line)] p-3 text-[16px] text-[var(--inner-ink)]">
            <input type="radio" name="action" checked={action === "export"} onChange={() => setAction("export")} />
            {t.export}
          </label>
          <label className="flex flex-1 items-center gap-2 rounded-[var(--inner-radius-md)] border border-[var(--inner-line)] p-3 text-[16px] text-[var(--inner-ink)]">
            <input type="radio" name="action" checked={action === "delete"} onChange={() => setAction("delete")} />
            {t.delete}
          </label>
        </div>

        {action === "delete" && (
          <p className="mt-4 text-[14px] leading-relaxed text-[var(--inner-muted)]">
            {t.deleteNote}
          </p>
        )}
      </div>
    </Screen>
  );
}
