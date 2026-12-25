import type { Metadata } from "next";
import { LegalDocument } from "@/components/LegalDocument";
import { RefundEn } from "@/components/legal/en";
import { RefundEs } from "@/components/legal/es";
import { getRequestLang } from "@/lib/i18n/lang";
import { getSiteUrl } from "@/lib/siteUrl";

const TITLE = { en: "Refund Policy", es: "Política de Reembolsos" };

export async function generateMetadata(): Promise<Metadata> {
  const lang = (await getRequestLang()) === "es" ? "es" : "en";
  return { title: TITLE[lang], alternates: { canonical: `${getSiteUrl()}/refund` } };
}

export default async function Page() {
  const lang = (await getRequestLang()) === "es" ? "es" : "en";
  return (
    <LegalDocument title={TITLE[lang]} lang={lang}>
      {lang === "es" ? <RefundEs /> : <RefundEn />}
    </LegalDocument>
  );
}
