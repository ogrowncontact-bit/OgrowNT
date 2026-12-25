import Link from "next/link";
import type { Lang } from "@/lib/i18n/lang";
import { getMessages } from "@/lib/i18n/messages";

/**
 * Header of the browsing pages: logo and the two places people actually go.
 * Everything else lives in PublicFooter, so on a phone the first screen
 * belongs to the quiz and not to a row of tiny links.
 */
export function PublicNav({ lang = "en" }: { lang?: Lang }) {
  const n = getMessages(lang).nav;
  const link = "flex min-h-[44px] items-center text-[14px] font-medium text-[var(--inner-ink-soft)]";
  return (
    <nav className="-mt-3 flex items-center justify-between">
      <Link href="/" className="flex min-h-[44px] items-center text-[14px] font-semibold tracking-[0.18em] text-[var(--inner-accent)]">
        INNER
      </Link>
      <div className="flex items-center gap-5">
        <Link href="/explore" className={link}>
          {n.explore}
        </Link>
        <Link href="/my-discoveries" className={link}>
          {n.myDiscoveries}
        </Link>
      </div>
    </nav>
  );
}

export function PublicFooter({ lang = "en" }: { lang?: Lang }) {
  const n = getMessages(lang).nav;
  const links: [string, string][] = [
    ["/how-it-works", n.howItWorks],
    ["/about", n.about],
    ["/support", n.support],
    ["/terms", n.terms],
    ["/privacy-policy", n.privacy],
    ["/cookies", n.cookies],
    ["/refund", n.refunds],
  ];
  return (
    <footer className="mt-12 border-t border-[var(--inner-line)] pt-4">
      <ul className="grid grid-cols-2 gap-x-4">
        {links.map(([href, label]) => (
          <li key={href}>
            <Link href={href} className="flex min-h-[44px] items-center text-[14px] text-[var(--inner-muted)]">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </footer>
  );
}
