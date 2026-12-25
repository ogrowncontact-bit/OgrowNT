import Link from "next/link";
import { Screen } from "@inner/ui";
import { verifyAccessLinkToken } from "@/lib/access";
import { getRequestLang, isLang } from "@/lib/i18n/lang";
import { AccessConfirmAction } from "@/components/AccessConfirmAction";

export const metadata = { robots: { index: false, follow: false } };

const T = {
  en: { badTitle: "This link no longer works", bad: "It has expired or was already used. Ask for a new one with the email you paid with.", again: "Get a new link", title: "Your report is here", body: "Tap to open it on this device.", many: "Tap to see every report you've bought on this device.", open: "Open my report", see: "See my reports", err: "We couldn't open it. Ask for a new link." },
  es: { badTitle: "Este enlace ya no funciona", bad: "Ha caducado o ya se usó. Pide uno nuevo con el correo con el que pagaste.", again: "Pedir un enlace nuevo", title: "Tu informe está aquí", body: "Pulsa para abrirlo en este dispositivo.", many: "Pulsa para ver en este dispositivo todos los informes que has comprado.", open: "Abrir mi informe", see: "Ver mis informes", err: "No hemos podido abrirlo. Pide un enlace nuevo." },
  pt: { badTitle: "Este link não funciona mais", bad: "Ele expirou ou já foi usado. Peça um novo com o e-mail da compra.", again: "Pedir um novo link", title: "Seu relatório está aqui", body: "Toque para abrir neste aparelho.", many: "Toque para ver neste aparelho todos os relatórios que comprou.", open: "Abrir meu relatório", see: "Ver meus relatórios", err: "Não foi possível abrir. Peça um novo link." },
};

export default async function AccessConfirmPage({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
  const { token } = await searchParams;
  const payload = verifyAccessLinkToken(token);
  const t = T[isLang(payload?.lang) ? payload.lang : await getRequestLang()];

  if (!payload || !token) {
    return (
      <Screen>
        <h1 className="font-display text-[24px] text-[var(--inner-ink)]">{t.badTitle}</h1>
        <p className="mt-3 text-[16px] leading-relaxed text-[var(--inner-ink-soft)]">{t.bad}</p>
        <Link href="/access" className="mt-6 inline-block text-[16px] font-medium text-[var(--inner-accent)] underline underline-offset-4">
          {t.again}
        </Link>
      </Screen>
    );
  }

  const single = payload.kind === "report";
  return (
    <Screen>
      <h1 className="font-display text-[24px] text-[var(--inner-ink)]">{single ? t.title : t.see}</h1>
      <p className="mt-3 text-[16px] leading-relaxed text-[var(--inner-ink-soft)]">{single ? t.body : t.many}</p>
      <AccessConfirmAction token={token} label={single ? t.open : t.see} errorText={t.err} />
    </Screen>
  );
}
