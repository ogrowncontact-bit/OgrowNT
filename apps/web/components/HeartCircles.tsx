/** Brand motif: two overlapping circles (two people, one connection). Decorative only. */
export function HeartCircles({ size = 72, className = "" }: { size?: number; className?: string }) {
  return (
    <svg aria-hidden="true" width={size} height={Math.round(size * 0.66)} viewBox="0 0 120 80" className={className}>
      <circle cx="78" cy="40" r="36" fill="var(--inner-accent-soft)" />
      <circle cx="44" cy="40" r="34" fill="none" stroke="var(--inner-accent)" strokeWidth="3" />
    </svg>
  );
}
