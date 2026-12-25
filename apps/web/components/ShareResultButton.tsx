"use client";

import { useState } from "react";
import { Button } from "@inner/ui";

interface ShareResultButtonProps {
  shareTitle: string;
  shareText: string;
  /** Where the friend lands; without it the message had nothing to tap. */
  shareUrl: string;
  label?: string;
  copiedLabel?: string;
}

/** Never shares raw answers or dimension scores — only the already-resolved profile-name copy passed in from the server. */
export function ShareResultButton({ shareTitle, shareText, shareUrl, label = "Share my result", copiedLabel = "Copied to clipboard" }: ShareResultButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleShare() {
    fetch("/api/events", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ eventName: "share_clicked" }),
      keepalive: true,
    }).catch(() => {});
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title: shareTitle, text: shareText, url: shareUrl });
        return;
      } catch {
        // user cancelled the native share sheet, or it's unsupported for this content — fall through to clipboard
      }
    }
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      await navigator.clipboard.writeText(`${shareText} ${shareUrl}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  return (
    <Button variant="ghost" onClick={handleShare} className="!w-auto !px-0">
      {copied ? copiedLabel : label}
    </Button>
  );
}
