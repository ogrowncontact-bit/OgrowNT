import Link from "next/link";

/**
 * A locked part of the report: its real title and the real first words, then
 * a blurred placeholder. Only the visible opening is ever sent to the browser.
 */
const FILLER = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim.";

export function TeaserCard({ title, opening, href, unlock }: { title: string; opening: string; href: string; unlock: string }) {
  return (
    <Link href={href} className="block rounded-[var(--inner-radius-lg)] border border-[var(--inner-line)] bg-[var(--inner-card)] p-5">
      <h3 className="font-display text-[19px] leading-snug text-[var(--inner-ink)]">{title}</h3>
      <p className="mt-2 text-[16px] leading-relaxed text-[var(--inner-ink-soft)]">{opening}…</p>
      <p aria-hidden="true" className="max-h-[52px] select-none overflow-hidden text-[16px] leading-relaxed text-[var(--inner-ink-soft)] blur-[5px]">
        {FILLER}
      </p>
      <p className="mt-3 flex items-center gap-2 text-[15px] font-medium text-[var(--inner-accent)]">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="5" y="11" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="2" />
          <path d="M8 11V7a4 4 0 0 1 8 0v4" stroke="currentColor" strokeWidth="2" />
        </svg>
        {unlock}
      </p>
    </Link>
  );
}

/** First words of a text, cut at a word boundary. */
export function opening(text: string, words = 11): string {
  return text.split(/\s+/).slice(0, words).join(" ").replace(/[,;:.]$/, "");
}
