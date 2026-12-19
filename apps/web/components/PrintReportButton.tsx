"use client";

/** Saves the report as a PDF through the browser's own print dialog — works everywhere, no server PDF needed. */
export function PrintReportButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="mb-6 inline-block rounded-[var(--inner-radius-pill)] border border-[var(--inner-line)] bg-[var(--inner-card)] px-5 py-3 text-[15px] font-medium text-[var(--inner-ink)] print:hidden"
    >
      {label}
    </button>
  );
}
