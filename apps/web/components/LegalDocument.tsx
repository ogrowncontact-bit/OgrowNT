import type { ReactNode } from "react";
import { Screen } from "@inner/ui";
import { PublicFooter, PublicNav } from "@/components/PublicNav";
import Link from "next/link";
import type { Lang } from "@/lib/i18n/lang";
import { getPages } from "@/lib/i18n/pages";

const UPDATED = { en: "25 December 2026", es: "25 de diciembre de 2026", pt: "25 de dezembro de 2026" };

/** Shared frame for terms, privacy, cookies and refunds. Texts live in components/legal/{en,es}.tsx; not reviewed by a lawyer yet. */
export function LegalDocument({ title, lang, children }: { title: string; lang: Lang; children: ReactNode }) {
  const t = getPages(lang).legal;
  return (
    <Screen align="top" eyebrow={<PublicNav lang={lang} />}>
      <h1 className="font-display text-[28px] leading-snug text-[var(--inner-ink)]">{title}</h1>
      <p className="mt-2 text-[14px] text-[var(--inner-muted)]">
        {t.updated}: {UPDATED[lang]}
      </p>
      <div className="mt-6 space-y-6 text-[16px] leading-relaxed text-[var(--inner-ink-soft)] [&_h2]:mt-8 [&_h2]:font-display [&_h2]:text-[20px] [&_h2]:text-[var(--inner-ink)] [&_h2]:first:mt-0 [&_li]:mt-1.5 [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-5">
        {children}
      </div>
      <Link href="/privacy" className="mt-8 flex min-h-[44px] items-center text-[16px] font-medium text-[var(--inner-accent)] underline underline-offset-4">
        {t.data}
      </Link>
      <PublicFooter lang={lang} />
    </Screen>
  );
}
