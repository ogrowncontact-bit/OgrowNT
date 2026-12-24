"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { Screen, Button, Checkbox } from "@inner/ui";
import type { Lang } from "@/lib/i18n/lang";
import { getMessages } from "@/lib/i18n/messages";

interface CheckoutFormProps {
  assessmentSessionId: string;
  productName: string;
  priceLabel: string;
  /** The visitor's own result, already shown to them for free. */
  profileName?: string;
  /** Section names the report really contains (see getPremiumPreviewItems). */
  items: string[];
  lang?: Lang;
}

const CONSENT_VERSION = "v1";

function LockIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" className="shrink-0">
      <rect x="5" y="11" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

function Circles({ size }: { size: number }) {
  return (
    <svg width={size} height={size * 0.62} viewBox="0 0 100 62" fill="none" aria-hidden="true" className="shrink-0">
      <circle cx="67" cy="31" r="29" fill="var(--inner-accent-soft)" />
      <circle cx="33" cy="31" r="28" stroke="var(--inner-accent)" strokeWidth="4" />
    </svg>
  );
}

/** Drawn cover of the report the visitor is buying: their own result on the front, lines standing in for the text. */
function ReportCover({ profileName }: { profileName?: string }) {
  return (
    <div className="relative h-[138px] w-[104px] shrink-0" aria-hidden="true">
      <div className="absolute inset-0 translate-x-[7px] translate-y-[5px] rotate-[5deg] rounded-[10px] border border-[var(--inner-line)] bg-[var(--inner-accent-soft)]" />
      <div className="absolute inset-0 -rotate-[2deg] rounded-[10px] border border-[var(--inner-line)] bg-[var(--inner-paper)] px-2.5 py-3 shadow-[var(--inner-shadow-card)]">
        <Circles size={30} />
        <p className="font-display mt-2 text-[12px] leading-[1.2] text-[var(--inner-ink)]">{profileName ?? "INNER"}</p>
        <div className="absolute inset-x-2.5 bottom-3 space-y-[5px]">
          <div className="h-[3px] w-full rounded bg-[var(--inner-line)]" />
          <div className="h-[3px] w-5/6 rounded bg-[var(--inner-line)]" />
          <div className="h-[3px] w-2/3 rounded bg-[var(--inner-accent)]" />
        </div>
      </div>
    </div>
  );
}

export function CheckoutForm({ assessmentSessionId, productName, priceLabel, profileName, items, lang = "en" }: CheckoutFormProps) {
  const m = getMessages(lang).checkout;
  const [email, setEmail] = useState("");
  const [marketingConsent, setMarketingConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [emailError, setEmailError] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  async function handleSubmit() {
    if (submitting) return;
    if (!emailValid) {
      setEmailError(true);
      inputRef.current?.focus();
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ assessmentSessionId, email: email.trim(), marketingConsent, consentVersion: CONSENT_VERSION, language: lang === "en" ? undefined : lang }),
      });
      if (!res.ok) throw new Error(m.error);
      const data = await res.json();
      window.location.href = data.checkoutUrl;
    } catch {
      setError(m.error);
      setSubmitting(false);
    }
  }

  return (
    <Screen
      align="top"
      footer={
        <div className="mx-auto w-full max-w-[520px]">
          {error && (
            <p role="alert" className="mb-3 text-sm text-[var(--inner-accent)]">
              {error}
            </p>
          )}
          <Button onClick={handleSubmit} disabled={submitting}>
            {submitting ? m.opening : m.pay(priceLabel)}
          </Button>
          <p className="mt-2 flex items-center justify-center gap-1.5 text-[12px] text-[var(--inner-muted)]">
            <LockIcon size={12} />
            {m.secureLine}
          </p>
        </div>
      }
    >
      <div className="mx-auto w-full max-w-[520px]">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 text-[15px] font-semibold tracking-[0.12em] text-[var(--inner-ink)]">
            <Circles size={32} />
            INNER
          </span>
          <span className="flex items-center gap-1.5 text-[12px] font-medium text-[var(--inner-muted)]">
            <LockIcon />
            {m.secure}
          </span>
        </div>

        <h1 className="font-display mt-6 text-[28px] leading-tight text-[var(--inner-ink)]">{m.title}</h1>

        <div className="mt-5 flex items-center gap-5 rounded-[var(--inner-radius-lg)] border border-[var(--inner-line)] bg-[var(--inner-card)] p-5 shadow-[var(--inner-shadow-card)]">
          <ReportCover profileName={profileName} />
          <div className="min-w-0">
            <p className="text-[14px] leading-snug text-[var(--inner-ink-soft)]">{productName}</p>
            <p className="font-display mt-2 text-[30px] leading-none text-[var(--inner-ink)]">{priceLabel}</p>
            <p className="mt-2 text-[13px] font-medium text-[var(--inner-accent)]">{m.oneTime}</p>
          </div>
        </div>

        <label htmlFor="checkout-email" className="mt-6 block text-[15px] font-medium text-[var(--inner-ink)]">
          {m.emailLabel}
        </label>
        <input
          ref={inputRef}
          id="checkout-email"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder={m.emailPlaceholder}
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setEmailError(false);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSubmit();
          }}
          aria-invalid={emailError}
          aria-describedby="checkout-email-hint"
          className={`mt-2 w-full rounded-[var(--inner-radius-md)] border bg-[var(--inner-card)] px-4 py-4 text-[16px] text-[var(--inner-ink)] placeholder:text-[var(--inner-muted)] focus:border-[var(--inner-accent)] focus:outline-none ${emailError ? "border-[var(--inner-accent)]" : "border-[var(--inner-line)]"}`}
        />
        <p id="checkout-email-hint" role={emailError ? "alert" : undefined} className={`mt-2 text-[13px] leading-relaxed ${emailError ? "text-[var(--inner-accent)]" : "text-[var(--inner-muted)]"}`}>
          {emailError ? m.emailInvalid : m.intro}
        </p>

        <h2 className="font-display mt-8 text-[21px] text-[var(--inner-ink)]">{m.youGet}</h2>
        <ul className="mt-3 space-y-2.5">
          {items.map((item) => (
            <li key={item} className="flex items-start gap-3 text-[15px] leading-snug text-[var(--inner-ink-soft)]">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="mt-px shrink-0" aria-hidden="true">
                <path d="M5 13l4 4L19 7" stroke="var(--inner-accent)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {item}
            </li>
          ))}
        </ul>

        <dl className="mt-8 divide-y divide-[var(--inner-line)] rounded-[var(--inner-radius-lg)] border border-[var(--inner-line)] px-5">
          {m.trust.map(([q, a]) => (
            <div key={q} className="py-4">
              <dt className="text-[14px] font-medium text-[var(--inner-ink)]">{q}</dt>
              <dd className="mt-1 text-[13px] leading-relaxed text-[var(--inner-ink-soft)]">{a}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-6">
          <Checkbox checked={marketingConsent} onChange={setMarketingConsent}>
            {m.consent}
          </Checkbox>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-[var(--inner-muted)]">{m.consentNote}</p>
        <p className="mt-3 text-xs leading-relaxed text-[var(--inner-muted)]">{m.withdrawal}</p>
        <p className="mt-3 text-xs leading-relaxed text-[var(--inner-muted)]">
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
