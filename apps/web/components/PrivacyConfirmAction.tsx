"use client";

import { useState } from "react";
import { Button } from "@inner/ui";

export function PrivacyConfirmAction({ token, action, cta, doneText, errText }: { token: string; action: "export" | "delete"; cta: string; doneText: string; errText: string }) {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  async function handleConfirm() {
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/privacy/execute", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      });
      if (!res.ok) {
        throw new Error();
      }

      if (action === "export") {
        const blob = await res.blob();
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = "inner-data-export.json";
        link.click();
        URL.revokeObjectURL(url);
      }

      setDone(true);
    } catch {
      setError(errText);
    } finally {
      setSubmitting(false);
    }
  }

  if (done) {
    return (
      <p className="mt-6 text-[15px] text-[var(--inner-ink-soft)]">
        {doneText}
      </p>
    );
  }

  return (
    <div className="mt-6">
      <Button onClick={handleConfirm} disabled={submitting}>
        {submitting ? "..." : cta}
      </Button>
      {error && (
        <p role="alert" className="mt-3 text-sm text-[var(--inner-accent)]">
          {error}
        </p>
      )}
    </div>
  );
}
