"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@inner/ui";
import type { Lang } from "@/lib/i18n/lang";
import { getMessages } from "@/lib/i18n/messages";

/**
 * Starts the quiz on load. Runs in the browser (not during the server render)
 * so link-preview bots never create sessions.
 */
export function AutoStartQuiz({ slug, lang }: { slug: string; lang: Lang }) {
  const m = getMessages(lang).cta;
  const router = useRouter();
  const searchParams = useSearchParams();
  const started = useRef(false);
  const [error, setError] = useState<string | null>(null);

  const begin = useCallback(async () => {
    setError(null);
    try {
      const utm = Object.fromEntries(
        ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"].map((k) => [k, searchParams.get(k) ?? undefined])
      );
      const res = await fetch("/api/sessions/start", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, utm, direct: true }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.assessmentSessionId) {
        setError(data?.message || m.startError);
        return;
      }
      // replace, so "back" returns to Instagram/Pinterest instead of this loading screen.
      router.replace(`/${slug}/session/${data.assessmentSessionId}`);
    } catch {
      setError(m.startError);
    }
  }, [slug, searchParams, router, m.startError]);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    void begin();
  }, [begin]);

  if (!error) {
    return (
      <p role="status" className="mt-4 text-center text-[16px] text-[var(--inner-ink-soft)]">
        {m.loading}
      </p>
    );
  }
  return (
    <div className="mt-6">
      <p role="alert" className="mb-4 text-center text-[15px] text-[var(--inner-accent)]">{error}</p>
      <Button onClick={begin}>{m.start}</Button>
    </div>
  );
}
