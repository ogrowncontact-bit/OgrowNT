"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { Lang } from "@/lib/i18n/lang";

const POLL_INTERVAL_MS = 4000;
const MAX_ATTEMPTS = 45; // ~3 min — real AI generation takes about a minute

const TEXT: Record<Lang, { late: string; refresh: string; still: string; help: string; checking: string }> = {
  en: { late: "This is taking longer than expected. Your payment went through and nothing was lost:", refresh: "refresh this page", still: "Still nothing after a few minutes?", help: "Get help", checking: "Checking for your report…" },
  pt: { late: "Está demorando mais que o normal. Seu pagamento foi aprovado e nada se perdeu:", refresh: "atualize esta página", still: "Nada depois de alguns minutos?", help: "Fale com o suporte", checking: "Verificando seu relatório…" },
  es: { late: "Está tardando más de lo normal. Tu pago se ha realizado y no se ha perdido nada:", refresh: "actualiza esta página", still: "¿Sigue igual en unos minutos?", help: "Contacta con soporte", checking: "Comprobando tu informe…" },
};

/**
 * Polls for the report this session's server component just told us isn't
 * ready yet. Real (non-mock) Stripe redirects the browser to this page as
 * soon as checkout succeeds, before the webhook that actually runs
 * completeOrder() is guaranteed to have landed — so "not ready yet" is a
 * real, expected state to design for, not just a Phase-3 formality.
 */
export function ReportPolling({ lang = "en" }: { lang?: Lang }) {
  const t = TEXT[lang];
  const router = useRouter();
  const [gaveUp, setGaveUp] = useState(false);

  useEffect(() => {
    let attempts = 0;
    const id = setInterval(() => {
      attempts += 1;
      if (attempts > MAX_ATTEMPTS) {
        clearInterval(id);
        setGaveUp(true);
        return;
      }
      router.refresh();
    }, POLL_INTERVAL_MS);
    return () => clearInterval(id);
  }, [router]);

  if (gaveUp) {
    return (
      <p className="mt-6 text-[14px] leading-relaxed text-[var(--inner-muted)]">
        {t.late}{" "}
        <button type="button" onClick={() => window.location.reload()} className="underline">
          {t.refresh}
        </button>
        . {t.still} <a href="/support" className="underline">{t.help}</a>.
      </p>
    );
  }

  return <span className="sr-only" role="status" aria-live="polite">{t.checking}</span>;
}
