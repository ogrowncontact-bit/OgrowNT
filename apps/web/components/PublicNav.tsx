import Link from "next/link";
import type { Lang } from "@/lib/i18n/lang";
import { getMessages } from "@/lib/i18n/messages";

/**
 * The one shared nav element for browsing pages (home, explore, landing
 * pages) — deliberately excluded from assessment-taking session subroutes
 * to preserve the "one primary action, no distraction" flow (see Screen's
 * own doc comment in packages/ui).
 */
export function PublicNav({ lang = "en" }: { lang?: Lang }) {
  const n = getMessages(lang).nav;
  return (
    <nav className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
      <Link href="/" className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--inner-muted)]">
        INNER
      </Link>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 sm:gap-x-4">
        <Link href="/explore" className="text-xs font-medium text-[var(--inner-muted)] underline underline-offset-4">
          {n.explore}
        </Link>
        <Link href="/how-it-works" className="text-xs font-medium text-[var(--inner-muted)] underline underline-offset-4">
          {n.howItWorks}
        </Link>
        <Link href="/my-discoveries" className="text-xs font-medium text-[var(--inner-muted)] underline underline-offset-4">
          {n.myDiscoveries}
        </Link>
        <Link href="/about" className="text-xs font-medium text-[var(--inner-muted)] underline underline-offset-4">
          {n.about}
        </Link>
        <Link href="/privacy-policy" className="text-xs text-[var(--inner-muted)] underline underline-offset-4 opacity-70">
          {n.privacy}
        </Link>
      </div>
    </nav>
  );
}
