"use client";

import { useEffect, useState } from "react";
import { HeartCircles } from "@/components/HeartCircles";

/** Shown only while the server really is working on the result; it never adds waiting time. */
export function AnalyzingScreen({ steps }: { steps: string[] }) {
  const [step, setStep] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => setStep((s) => Math.min(s + 1, steps.length - 1)), 1400);
    return () => clearInterval(timer);
  }, [steps.length]);

  return (
    <div role="status" className="flex min-h-dvh flex-col items-center justify-center bg-[var(--inner-paper)] px-6 text-center">
      <HeartCircles size={132} className="animate-pulse motion-reduce:animate-none" />
      <p className="mt-8 font-display text-[26px] leading-tight text-[var(--inner-ink)]">{steps[step]}</p>
      <div aria-hidden="true" className="mt-6 flex gap-2">
        {steps.map((s, i) => (
          <span key={s} className={`h-2 w-8 rounded-full ${i <= step ? "bg-[var(--inner-accent)]" : "bg-[var(--inner-line)]"}`} />
        ))}
      </div>
    </div>
  );
}
