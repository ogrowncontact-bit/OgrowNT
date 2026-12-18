"use client";

import { useState } from "react";
import Link from "next/link";
import { Screen, Button, Checkbox } from "@inner/ui";
import type { Lang } from "@/lib/i18n/lang";
import { getMessages } from "@/lib/i18n/messages";

interface CheckoutFormProps {
  slug: string;
  assessmentSessionId: string;
  productName: string;
  priceLabel: string;
  lang?: Lang;
}

const CONSENT_VERSION = "v1";

export function CheckoutForm({ slug, assessmentSessionId, productName, priceLabel, lang = "en" }: CheckoutFormProps) {
  const m = getMessages(lang).checkout;
  const [email, setEmail] = useState("");
  const [marketingConsent, setMarketingConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  async function handleSubmit() {
    if (!emailValid || submitting) return;
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ assessmentSessionId, email, marketingConsent, consentVersion: CONSENT_VERSION, language: lang === "en" ? undefined : lang }),
      });
      if (!res.ok) throw new Error((await res.json().catch(() => null))?.error ?? m.error);
      const data = await res.json();
      window.location.href = data.checkoutUrl;
    } catch (e) {
      setError(e instanceof Error ? e.message : m.error);
      setSubmitting(false);
    }
  }

  return (
    <Screen
      align="top"
      footer={
        <>
          <Button onClick={handleSubmit} disabled={!emailValid || submitting}>
            {submitting ? "..." : m.pay(priceLabel)}
          </Button>
          {error && (
            <p role="alert" className="mt-3 text-sm text-[var(--inner-accent)]">
              {error}
            </p>
          )}
        </>
      }
    >
      <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-[var(--inner-muted)]">{m.eyebrow}</p>
      <h1 id="checkout-email-heading" className="font-display text-[26px] leading-snug text-[var(--inner-ink)]">
        {m.title}
      </h1>
      <p className="mt-3 text-[14px] leading-relaxed text-[var(--inner-ink-soft)]">
        {m.intro}
      </p>

      <div className="mt-6 flex items-center justify-between rounded-[var(--inner-radius-md)] border border-[var(--inner-line)] bg-[var(--inner-card)] px-4 py-3">
        <span className="text-[14px] font-medium text-[var(--inner-ink)]">{productName}</span>
        <span className="text-[14px] font-medium text-[var(--inner-ink)]">{priceLabel}</span>
      </div>

      <div className="mt-8">
        <input
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="you@example.com"
          aria-labelledby="checkout-email-heading"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-[var(--inner-radius-md)] border border-[var(--inner-line)] bg-[var(--inner-card)] px-4 py-4 text-[16px] text-[var(--inner-ink)] placeholder:text-[var(--inner-muted)] focus:border-[var(--inner-accent)] focus:outline-none"
        />

        <div className="mt-5">
          <Checkbox checked={marketingConsent} onChange={setMarketingConsent}>
            {m.consent}
          </Checkbox>
        </div>

        <p className="mt-4 text-xs leading-relaxed text-[var(--inner-muted)]">
          {m.consentNote}
        </p>

        <p className="mt-4 text-xs leading-relaxed text-[var(--inner-muted)]">
          {m.withdrawal}
        </p>

        <p className="mt-4 text-xs leading-relaxed text-[var(--inner-muted)]">
          {m.agree}{" "}
          <Link href="/terms" className="underline">
            {m.terms}
          </Link>{" "}
          {m.and}{" "}
          <Link href="/privacy-policy" className="underline">
            {m.privacy}
          </Link>
          {m.see}{" "}
          <Link href="/refund" className="underline">
            {m.refund}
          </Link>{" "}
          {m.refundTail}
        </p>
      </div>
    </Screen>
  );
}
