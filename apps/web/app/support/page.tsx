import type { Metadata } from "next";
import Link from "next/link";
import { Screen } from "@inner/ui";
import { PublicFooter, PublicNav } from "@/components/PublicNav";
import { IssueReportForm } from "@/components/IssueReportForm";
import { getRequestLang } from "@/lib/i18n/lang";
import { getMessages } from "@/lib/i18n/messages";
import { getPages } from "@/lib/i18n/pages";

export async function generateMetadata(): Promise<Metadata> {
  return { title: getMessages(await getRequestLang()).nav.support };
}

export default async function SupportPage() {
  const lang = await getRequestLang();
  const t = getPages(lang).support;
  const link = "flex min-h-[44px] items-center text-[16px] font-medium text-[var(--inner-accent)] underline underline-offset-4";
  return (
    <Screen align="top" eyebrow={<PublicNav lang={lang} />}>
      <h1 className="font-display text-[30px] leading-tight text-[var(--inner-ink)]">{t.title}</h1>
      <section className="mt-6 rounded-[var(--inner-radius-lg)] border border-[var(--inner-line)] bg-[var(--inner-card)] p-5">
        <h2 className="font-display text-[19px] text-[var(--inner-ink)]">{t.openTitle}</h2>
        <p className="mt-2 text-[16px] leading-relaxed text-[var(--inner-ink-soft)]">{t.openBody}</p>
        <Link href="/my-discoveries" className={link}>
          {t.openMine}
        </Link>
        <Link href="/access" className={link}>
          {t.openEmail}
        </Link>
      </section>
      <IssueReportForm t={t} />
      <PublicFooter lang={lang} />
    </Screen>
  );
}
