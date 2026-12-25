"use client";

import { useState } from "react";
import { Screen, Button } from "@inner/ui";

const T = {
  en: { doneTitle: "Check your inbox", done: "If you bought a report with that email, we've sent you a link to open it. It can take a few minutes; check spam too.", send: "Send me the link", title: "Open your reports", intro: "New phone, or lost the page? Enter the email you paid with and we'll send you a link to every INNER report you've bought.", many: "Too many requests. Wait a few minutes and try again." },
  es: { doneTitle: "Revisa tu correo", done: "Si compraste un informe con ese correo, te hemos enviado un enlace para abrirlo. Puede tardar unos minutos; mira también en spam.", send: "Enviarme el enlace", title: "Accede a tus informes", intro: "¿Has cambiado de móvil o perdiste la página? Escribe el correo con el que pagaste y te enviamos un enlace a todos tus informes de INNER.", many: "Demasiadas solicitudes. Espera unos minutos e inténtalo de nuevo." },
  pt: { doneTitle: "Confira seu e-mail", done: "Se você comprou um relatório com esse e-mail, enviamos um link para abri-lo. Pode levar alguns minutos; olhe também o spam.", send: "Enviar o link", title: "Acesse seus relatórios", intro: "Trocou de celular ou perdeu a página? Digite o e-mail da compra e enviamos um link para todos os seus relatórios da INNER.", many: "Muitas tentativas. Espere alguns minutos e tente de novo." },
};

export function AccessRequestForm({ lang }: { lang: keyof typeof T }) {
  const t = T[lang];
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  async function handleSubmit() {
    if (!emailValid || submitting) return;
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/access/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (res.status === 429) {
        setError(t.many);
        return;
      }
      setDone(true);
    } finally {
      setSubmitting(false);
    }
  }

  if (done) {
    return (
      <Screen>
        <h1 className="font-display text-[24px] text-[var(--inner-ink)]">{t.doneTitle}</h1>
        <p className="mt-3 text-[15px] text-[var(--inner-ink-soft)]">
          {t.done}
        </p>
      </Screen>
    );
  }

  return (
    <Screen
      footer={
        <Button onClick={handleSubmit} disabled={!emailValid || submitting}>
          {submitting ? "..." : t.send}
        </Button>
      }
    >
      <h1 className="font-display text-[26px] leading-snug text-[var(--inner-ink)]">{t.title}</h1>
      <p className="mt-3 text-[15px] leading-relaxed text-[var(--inner-ink-soft)]">
        {t.intro}
      </p>

      <div className="mt-8">
        <label htmlFor="access-email" className="sr-only">
          Email
        </label>
        <input
          id="access-email"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-[var(--inner-radius-md)] border border-[var(--inner-line)] bg-[var(--inner-card)] px-4 py-4 text-[16px] text-[var(--inner-ink)] placeholder:text-[var(--inner-muted)] focus:border-[var(--inner-accent)] focus:outline-none"
        />

        {error && (
          <p role="alert" className="mt-4 text-sm text-[var(--inner-accent)]">
            {error}
          </p>
        )}
      </div>
    </Screen>
  );
}
