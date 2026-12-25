"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const KEY = "inner_ads_consent";

/**
 * Meta's ad-measurement pixel, only with permission (EU cookie rules).
 * Asked only to people who arrive from a Meta ad: everyone else never sees
 * the question and never gets the cookie. Never runs on quiz, result or
 * report pages, so nothing about someone's answers can reach Meta.
 */
export function MetaPixel({ pixelId, copy }: { pixelId?: string; copy: { text: string; yes: string; no: string } }) {
  const pathname = usePathname();
  const isPrivate = pathname.includes("/session/") || pathname.startsWith("/access") || pathname.startsWith("/admin");
  const [ask, setAsk] = useState(false);

  useEffect(() => {
    if (!pixelId || isPrivate) return;
    let choice: string | null = null;
    try {
      choice = localStorage.getItem(KEY);
    } catch {
      return; // no storage, so no way to remember a "no": don't ask and don't load
    }
    if (choice === "yes") load(pixelId);
    else if (choice === null) {
      const q = new URLSearchParams(window.location.search);
      setAsk(q.has("fbclid") || /^(meta|facebook|fb)$/i.test(q.get("utm_source") ?? ""));
    }
  }, [pixelId, isPrivate, pathname]);

  function answer(yes: boolean) {
    try {
      localStorage.setItem(KEY, yes ? "yes" : "no");
    } catch {}
    setAsk(false);
    if (yes && pixelId) load(pixelId);
  }

  if (!ask || isPrivate) return null;
  const btn = "min-h-[44px] flex-1 rounded-[var(--inner-radius-pill)] border border-[var(--inner-ink)] px-4 text-[15px] font-medium text-[var(--inner-ink)]";
  return (
    <div role="dialog" aria-label={copy.text} className="fixed inset-x-3 top-3 z-50 rounded-[var(--inner-radius-md)] bg-[var(--inner-card)] p-4 shadow-lg">
      <p className="text-[15px] leading-snug text-[var(--inner-ink)]">{copy.text}</p>
      <div className="mt-3 flex gap-3">
        <button type="button" className={btn} onClick={() => answer(false)}>
          {copy.no}
        </button>
        <button type="button" className={btn} onClick={() => answer(true)}>
          {copy.yes}
        </button>
      </div>
    </div>
  );
}

interface Fbq {
  (...args: unknown[]): void;
  queue: unknown[];
  loaded: boolean;
  version: string;
  disablePushState: boolean;
  callMethod?: (...args: unknown[]) => void;
}

function load(pixelId: string) {
  const w = window as unknown as { fbq?: Fbq };
  if (!w.fbq) {
    const fbq = ((...args: unknown[]) => {
      if (fbq.callMethod) fbq.callMethod(...args);
      else fbq.queue.push(args);
    }) as Fbq;
    fbq.queue = [];
    fbq.loaded = true;
    fbq.version = "2.0";
    // Without these two, Meta's script reports every page change (quiz and results included) and button clicks by itself.
    fbq.disablePushState = true;
    w.fbq = fbq;
    fbq("set", "autoConfig", false, pixelId);
    fbq("init", pixelId);
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.appendChild(script);
  }
  w.fbq("track", "PageView");
}
