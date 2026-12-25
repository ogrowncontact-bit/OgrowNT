import type { Metadata } from "next";
import Link from "next/link";
import { Screen } from "@inner/ui";
import { PublicFooter, PublicNav } from "@/components/PublicNav";
import { getTrustPoints } from "@/lib/landingContent";
import { getSiteUrl } from "@/lib/siteUrl";
import { getRequestLang } from "@/lib/i18n/lang";
import { getMessages } from "@/lib/i18n/messages";
import { getPages } from "@/lib/i18n/pages";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getRequestLang();
  return { title: getMessages(lang).nav.howItWorks, alternates: { canonical: `${getSiteUrl()}/how-it-works` } };
}

export default async function HowItWorksPage() {
  const lang = await getRequestLang();
  const t = getPages(lang).how;
  return (
    <Screen align="top" eyebrow={<PublicNav lang={lang} />}>
      <h1 className="font-display text-[30px] leading-tight text-[var(--inner-ink)]">{t.title}</h1>
      <ol className="mt-8 space-y-7">
        {t.steps.map(([title, body], i) => (
          <li key={title} className="flex gap-4">
            <span aria-hidden className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--inner-accent-soft)] text-[16px] font-semibold text-[var(--inner-ink)]">
              {i + 1}
            </span>
            <div>
              <h2 className="font-display text-[19px] text-[var(--inner-ink)]">{title}</h2>
              <p className="mt-1 text-[16px] leading-relaxed text-[var(--inner-ink-soft)]">{body}</p>
            </div>
          </li>
        ))}
      </ol>
      <Link href="/explore" className="mt-10 block rounded-[var(--inner-radius-pill)] bg-[var(--inner-accent)] px-6 py-4 text-center text-[16px] font-medium text-[var(--inner-accent-contrast)]">
        {t.cta}
      </Link>
      <h2 className="mt-12 font-display text-[19px] text-[var(--inner-ink)]">{getMessages(lang).landing.privacy}</h2>
      <ul className="mt-3 space-y-2">
        {getTrustPoints(lang).map((point) => (
          <li key={point} className="text-[15px] leading-relaxed text-[var(--inner-ink-soft)]">
            {point}
          </li>
        ))}
      </ul>
      <PublicFooter lang={lang} />
    </Screen>
  );
}
