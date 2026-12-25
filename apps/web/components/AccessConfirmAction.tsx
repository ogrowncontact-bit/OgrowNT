"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@inner/ui";

export function AccessConfirmAction({ token, label, errorText }: { token: string; label: string; errorText: string }) {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleConfirm() {
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/access/execute", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      });
      if (!res.ok) {
        throw new Error(errorText);
      }
      const data = await res.json();
      router.push(data.next ?? "/access/reports");
    } catch {
      setError(errorText);
      setSubmitting(false);
    }
  }

  return (
    <div className="mt-6">
      <Button onClick={handleConfirm} disabled={submitting}>
        {submitting ? "..." : label}
      </Button>
      {error && (
        <p role="alert" className="mt-3 text-sm text-[var(--inner-accent)]">
          {error}
        </p>
      )}
    </div>
  );
}
