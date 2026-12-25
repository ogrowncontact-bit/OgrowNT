import type { Metadata } from "next";
import Link from "next/link";
import { Screen } from "@inner/ui";
import { PublicFooter, PublicNav } from "@/components/PublicNav";
import { getSiteUrl } from "@/lib/siteUrl";
import { getRequestLang } from "@/lib/i18n/lang";
import { getMessages } from "@/lib/i18n/messages";
import { getPages } from "@/lib/i18n/pages";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getRequestLang();
  return { title: getMessages(lang).nav.about, alternates: { canonical: `${getSiteUrl()}/about` } };
}

export default async function AboutPage() {
  const lang = await getRequestLang();
  const t = getPages(lang).about;
  return (
    <Screen align="top" eyebrow={<PublicNav lang={lang} />}>
      <h1 className="font-display text-[30px] leading-tight text-[var(--inner-ink)]">{t.title}</h1>
      <div className="mt-6 space-y-4 text-[17px] leading-relaxed text-[var(--inner-ink-soft)]">
        {t.paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
      <Link href="/explore" className="mt-10 block rounded-[var(--inner-radius-pill)] bg-[var(--inner-accent)] px-6 py-4 text-center text-[16px] font-medium text-[var(--inner-accent-contrast)]">
        {t.cta}
      </Link>
      <PublicFooter lang={lang} />
    </Screen>
  );
}
