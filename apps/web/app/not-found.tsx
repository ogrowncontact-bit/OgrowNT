import Link from "next/link";
import { Screen } from "@inner/ui";
import { getRequestLang } from "@/lib/i18n/lang";
import { getPages } from "@/lib/i18n/pages";

export default async function NotFound() {
  const t = getPages(await getRequestLang()).notFound;
  return (
    <Screen
      footer={
        <Link href="/explore" className="block rounded-[var(--inner-radius-pill)] bg-[var(--inner-accent)] px-6 py-4 text-center text-[16px] font-medium text-[var(--inner-accent-contrast)]">
          {t.cta}
        </Link>
      }
    >
      <h1 className="font-display text-[30px] leading-tight text-[var(--inner-ink)]">{t.title}</h1>
      <p className="mt-4 text-[17px] leading-relaxed text-[var(--inner-ink-soft)]">{t.body}</p>
    </Screen>
  );
}
