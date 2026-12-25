import type { Metadata } from "next";
import { LegalDocument } from "@/components/LegalDocument";
import { PrivacyEn } from "@/components/legal/en";
import { PrivacyEs } from "@/components/legal/es";
import { getRequestLang } from "@/lib/i18n/lang";
import { getSiteUrl } from "@/lib/siteUrl";

const TITLE = { en: "Privacy Policy", es: "Política de Privacidad" };

export async function generateMetadata(): Promise<Metadata> {
  const lang = (await getRequestLang()) === "es" ? "es" : "en";
  return { title: TITLE[lang], alternates: { canonical: `${getSiteUrl()}/privacy-policy` } };
}

export default async function Page() {
  const lang = (await getRequestLang()) === "es" ? "es" : "en";
  return (
    <LegalDocument title={TITLE[lang]} lang={lang}>
      {lang === "es" ? <PrivacyEs /> : <PrivacyEn />}
    </LegalDocument>
  );
}
