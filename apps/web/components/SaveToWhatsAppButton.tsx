"use client";

/** Opens WhatsApp with the buyer's private report link, to send to their own chat. Keeps the report reachable without email. */
export function SaveToWhatsAppButton({ label, text }: { label: string; text: string }) {
  function trackClick() {
    fetch("/api/events", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ eventName: "report_saved_whatsapp" }), // never the link itself
      keepalive: true,
    }).catch(() => {});
  }

  return (
    <a
      href={`https://wa.me/?text=${encodeURIComponent(text)}`}
      target="_blank"
      rel="noopener noreferrer"
      onClick={trackClick}
      className="block w-full rounded-[var(--inner-radius-pill)] bg-[#0b6b4f] px-5 py-4 text-center text-[16px] font-semibold text-white"
    >
      {label}
    </a>
  );
}
