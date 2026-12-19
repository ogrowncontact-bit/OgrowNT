import Link from "next/link";
import type { Lang } from "@/lib/i18n/lang";

/**
 * Locked report sections shown blurred before purchase. The blurred text is
 * a neutral placeholder (never real report content), so nothing paid leaks,
 * but the reader sees how much is waiting behind the lock.
 */
const FILLER: Record<Lang, string> = {
  en: "This part of your report looks at how this pattern shows up in your closest relationships, what usually sets it off, and what tends to help you feel steady and understood again.",
  pt: "Esta parte do seu relatório mostra como esse padrão aparece nas suas relações mais próximas, o que costuma ativá-lo e o que ajuda você a se sentir seguro(a) e compreendido(a) de novo.",
  es: "Esta parte de tu informe muestra cómo aparece este patrón en tus relaciones más cercanas, qué suele activarlo y qué te ayuda a sentirte en calma y comprendido(a) otra vez.",
};

const UNLOCK: Record<Lang, string> = {
  en: "Unlock",
  pt: "Desbloquear",
  es: "Desbloquear",
};

function LockIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="shrink-0">
      <rect x="5" y="11" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export function LockedSections({
  titles,
  lang,
  href,
  max = 4,
}: {
  titles: string[];
  lang: Lang;
  href: string;
  max?: number;
}) {
  const shown = titles.slice(0, max);
  return (
    <div className="space-y-3">
      {shown.map((title, i) => (
        <Link
          key={title + i}
          href={href}
          className="relative block overflow-hidden rounded-[var(--inner-radius-lg)] border border-[var(--inner-line)] bg-[var(--inner-card)] p-5"
        >
          <p className="mb-2 flex items-center gap-2 text-[13px] font-medium text-[var(--inner-ink)]">
            <span className="text-[var(--inner-accent)]">
              <LockIcon />
            </span>
            {title}
          </p>
          <p
            aria-hidden="true"
            className="select-none text-[14px] leading-relaxed text-[var(--inner-ink-soft)] blur-[5px]"
          >
            {FILLER[lang]}
          </p>
          <span className="absolute bottom-4 right-4 rounded-[var(--inner-radius-pill)] bg-[var(--inner-accent)] px-3 py-1 text-[12px] font-medium text-[var(--inner-accent-contrast)]">
            {UNLOCK[lang]}
          </span>
        </Link>
      ))}
    </div>
  );
}
