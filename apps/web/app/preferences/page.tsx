import Link from "next/link";
import { redirect } from "next/navigation";
import { Screen } from "@inner/ui";
import { readAccessUserId } from "@/lib/access";
import { getMarketingPreference } from "@/lib/preferences";
import { getRequestLang } from "@/lib/i18n/lang";
import { PreferenceToggle } from "@/components/PreferenceToggle";

export const dynamic = "force-dynamic";
export const metadata = { robots: { index: false, follow: false } };

const T = {
  en: { title: "Email preferences", body: "This only covers news and recommendations. It never affects the reports you've bought.", label: "I'd like to receive new quizzes and updates by email.", err: "It couldn't be saved. Please try again.", back: "Back to your reports" },
  es: { title: "Preferencias de correo", body: "Esto solo afecta a novedades y recomendaciones. Nunca cambia el acceso a los informes que has comprado.", label: "Quiero recibir nuevos tests y novedades por correo.", err: "No se ha podido guardar. Inténtalo de nuevo.", back: "Volver a tus informes" },
  pt: { title: "Preferências de e-mail", body: "Isso só vale para novidades e recomendações. Nunca muda o acesso aos relatórios que você comprou.", label: "Quero receber novos quizzes e novidades por e-mail.", err: "Não foi possível salvar. Tente de novo.", back: "Voltar aos seus relatórios" },
};

export default async function PreferencesPage() {
  const userId = await readAccessUserId();
  if (!userId) redirect("/access");

  const t = T[await getRequestLang()];
  const { subscribed } = await getMarketingPreference(userId);

  return (
    <Screen align="top">
      <h1 className="font-display text-[26px] leading-tight text-[var(--inner-ink)]">{t.title}</h1>
      <p className="mt-3 text-[15px] leading-relaxed text-[var(--inner-ink-soft)]">
        {t.body}
      </p>

      <div className="mt-8">
        <PreferenceToggle initialSubscribed={subscribed} label={t.label} errText={t.err} />
      </div>

      <p className="mt-10 text-[13px] text-[var(--inner-muted)]">
        <Link href="/access/reports" className="underline">
          {t.back}
        </Link>
      </p>
    </Screen>
  );
}
