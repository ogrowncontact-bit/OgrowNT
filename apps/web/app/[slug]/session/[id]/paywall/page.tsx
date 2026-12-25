import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { prisma } from "@inner/db";
import { Screen, Button } from "@inner/ui";
import { hasPaidOrderInProgress } from "@/lib/paidOrder";
import { readAnonymousSessionId } from "@/lib/anonymousSession";
import { track } from "@/lib/analytics";
import { getQuizLang } from "@/lib/i18n/content";
import { getMessages } from "@/lib/i18n/messages";

export default async function PaywallPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string; id: string }>;
  searchParams: Promise<{ payment?: string }>;
}) {
  const { slug, id } = await params;
  const { payment } = await searchParams;

  const anonymousSessionId = await readAnonymousSessionId();
  if (!anonymousSessionId) redirect(`/${slug}`);

  const session = await prisma.assessmentSession.findUnique({ where: { id } });
  if (!session || session.anonymousSessionId !== anonymousSessionId) notFound();
  if (session.status !== "completed") redirect(`/${slug}/session/${id}`);

  const existingEntitlement = await prisma.entitlement.findFirst({ where: { assessmentSessionId: id } });
  if (existingEntitlement) redirect(`/${slug}/session/${id}/report`);
  if (await hasPaidOrderInProgress(id)) redirect(`/${slug}/session/${id}/report`);

  // Only shown when a payment didn't go through; anyone else belongs on their result.
  if (payment !== "failed") redirect(`/${slug}/session/${id}/result`);

  const m = getMessages(await getQuizLang(session.sourceSlug)).paywall;
  await track({ anonymousSessionId, eventName: "payment_failed", assessmentId: session.assessmentId });

  return (
    <Screen
      footer={
        <Link href={`/${slug}/session/${id}/checkout`}>
          <Button>{m.tryAgain}</Button>
        </Link>
      }
    >
      <h1 className="font-display text-[30px] leading-tight text-[var(--inner-ink)]">{m.failedTitle}</h1>
      <p className="mt-4 text-[17px] leading-relaxed text-[var(--inner-ink-soft)]">{m.failedBody}</p>
    </Screen>
  );
}
