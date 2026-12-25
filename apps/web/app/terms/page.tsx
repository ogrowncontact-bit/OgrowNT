import type { Metadata } from "next";
import { LegalDocument } from "@/components/LegalDocument";
import { TermsEn } from "@/components/legal/en";
import { TermsEs } from "@/components/legal/es";
import { getRequestLang } from "@/lib/i18n/lang";
import { getSiteUrl } from "@/lib/siteUrl";

const TITLE = { en: "Terms of Service", es: "Términos del Servicio" };

export async function generateMetadata(): Promise<Metadata> {
  const lang = (await getRequestLang()) === "es" ? "es" : "en";
  return { title: TITLE[lang], alternates: { canonical: `${getSiteUrl()}/terms` } };
}

export default async function Page() {
  const lang = (await getRequestLang()) === "es" ? "es" : "en";
  return (
    <LegalDocument title={TITLE[lang]} lang={lang}>
      {lang === "es" ? <TermsEs /> : <TermsEn />}
    </LegalDocument>
  );
}
