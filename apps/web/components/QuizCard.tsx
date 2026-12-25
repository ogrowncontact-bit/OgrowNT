import Link from "next/link";
import { ArtTile, quizArt } from "@/components/Art";

export function QuizCard({ slug, name, hook, tag, badge, comingSoon }: { slug: string; name: string; hook: string; tag: string; badge?: string; comingSoon?: string }) {
  const body = (
    <>
      <ArtTile piece={quizArt(slug)} className="h-[104px] w-[92px] shrink-0 rounded-[var(--inner-radius-md)]" />
      <div className="min-w-0 flex-1">
        <h2 className="font-display text-[20px] leading-tight text-[var(--inner-ink)]">{name}</h2>
        <p className="mt-1 text-[15px] leading-snug text-[var(--inner-ink-soft)]">{hook}</p>
        <p className="mt-2 text-[13px] font-medium text-[var(--inner-accent)]">{comingSoon ?? badge ?? tag}</p>
      </div>
    </>
  );
  const box = "flex items-center gap-4 rounded-[var(--inner-radius-lg)] border border-[var(--inner-line)] bg-[var(--inner-card)] p-3 pr-4";
  if (comingSoon) return <div className={`${box} opacity-60`}>{body}</div>;
  return (
    <Link href={`/${slug}`} className={box}>
      {body}
    </Link>
  );
}
