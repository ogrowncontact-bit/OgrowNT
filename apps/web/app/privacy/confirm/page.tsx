import { Screen } from "@inner/ui";
import { verifyPrivacyToken } from "@/lib/privacy";
import { getRequestLang } from "@/lib/i18n/lang";
import { PrivacyConfirmAction } from "@/components/PrivacyConfirmAction";

const T = {
  en: { badTitle: "This link no longer works", bad: "Links last 30 minutes. Ask for a new one from the privacy page.", delTitle: "Delete your data", del: "This erases your answers and your account for good. It can't be undone. Purchase records are kept without your personal details, only where the law requires it.", expTitle: "Download your data", exp: "You'll get a file with your answers, results, orders and email choices.", delCta: "Delete my data for good", expCta: "Download my data", delDone: "Your data has been deleted.", expDone: "Your download should have started.", err: "Something went wrong. Please try again." },
  es: { badTitle: "Este enlace ya no funciona", bad: "Los enlaces duran 30 minutos. Pide uno nuevo desde la página de privacidad.", delTitle: "Borrar tus datos", del: "Esto borra tus respuestas y tu cuenta para siempre. No se puede deshacer. Los registros de compra se guardan sin tus datos personales, solo cuando la ley lo exige.", expTitle: "Descargar tus datos", exp: "Recibirás un archivo con tus respuestas, resultados, compras y preferencias de correo.", delCta: "Borrar mis datos para siempre", expCta: "Descargar mis datos", delDone: "Tus datos se han borrado.", expDone: "La descarga debería haber empezado.", err: "Algo ha salido mal. Inténtalo de nuevo." },
  pt: { badTitle: "Este link não funciona mais", bad: "Os links duram 30 minutos. Peça um novo na página de privacidade.", delTitle: "Apagar seus dados", del: "Isso apaga suas respostas e sua conta para sempre. Não dá para desfazer. Os registros de compra ficam sem seus dados pessoais, só quando a lei exige.", expTitle: "Baixar seus dados", exp: "Você recebe um arquivo com suas respostas, resultados, compras e preferências de e-mail.", delCta: "Apagar meus dados para sempre", expCta: "Baixar meus dados", delDone: "Seus dados foram apagados.", expDone: "O download deve ter começado.", err: "Algo deu errado. Tente de novo." },
};

export default async function PrivacyConfirmPage({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
  const { token } = await searchParams;
  const payload = verifyPrivacyToken(token);
  const t = T[await getRequestLang()];

  if (!payload || !token) {
    return (
      <Screen>
        <h1 className="font-display text-[24px] text-[var(--inner-ink)]">{t.badTitle}</h1>
        <p className="mt-3 text-[15px] text-[var(--inner-ink-soft)]">
          {t.bad}
        </p>
      </Screen>
    );
  }

  const isDelete = payload.action === "delete";

  return (
    <Screen>
      <h1 className="font-display text-[24px] text-[var(--inner-ink)]">
        {isDelete ? t.delTitle : t.expTitle}
      </h1>
      <p className="mt-3 text-[15px] leading-relaxed text-[var(--inner-ink-soft)]">
        {isDelete ? t.del : t.exp}
      </p>
      <PrivacyConfirmAction token={token} action={payload.action} cta={isDelete ? t.delCta : t.expCta} doneText={isDelete ? t.delDone : t.expDone} errText={t.err} />
    </Screen>
  );
}
