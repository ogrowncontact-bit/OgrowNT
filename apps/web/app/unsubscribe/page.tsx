import { prisma } from "@inner/db";
import { Screen } from "@inner/ui";
import { getRequestLang } from "@/lib/i18n/lang";
import { verifyToken } from "@/lib/security/signedToken";

const T = {
  en: { badTitle: "This link no longer works", bad: "If you still get emails you don't want, reply to any of them and we'll sort it out.", title: "Done, no more news from us", body: "You won't get news or recommendations. Emails about something you buy will still arrive." },
  es: { badTitle: "Este enlace ya no funciona", bad: "Si sigues recibiendo correos que no quieres, responde a cualquiera y lo arreglamos.", title: "Listo, no te enviaremos más novedades", body: "No recibirás novedades ni recomendaciones. Los correos sobre algo que compres sí te llegarán." },
  pt: { badTitle: "Este link não funciona mais", bad: "Se ainda recebe e-mails que não quer, responda a qualquer um e resolvemos.", title: "Pronto, não enviaremos mais novidades", body: "Você não receberá novidades nem recomendações. E-mails sobre algo que você comprar ainda chegam." },
};

export default async function UnsubscribePage({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
  const { token } = await searchParams;
  const payload = verifyToken<{ userId: string }>(token);

  const t = T[await getRequestLang()];

  if (!payload) {
    return (
      <Screen>
        <h1 className="font-display text-[24px] text-[var(--inner-ink)]">{t.badTitle}</h1>
        <p className="mt-3 text-[15px] text-[var(--inner-ink-soft)]">
          {t.bad}
        </p>
      </Screen>
    );
  }

  await prisma.unsubscribe.upsert({
    where: { userId_scope: { userId: payload.userId, scope: "all" } },
    update: {},
    create: { userId: payload.userId, scope: "all" },
  });

  return (
    <Screen>
      <h1 className="font-display text-[24px] text-[var(--inner-ink)]">{t.title}</h1>
      <p className="mt-3 text-[15px] text-[var(--inner-ink-soft)]">
        {t.body}
      </p>
    </Screen>
  );
}
