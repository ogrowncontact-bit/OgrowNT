import type { Metadata } from "next";
import { LegalDocument } from "@/components/LegalDocument";
import { CookiesEn } from "@/components/legal/en";
import { CookiesEs } from "@/components/legal/es";
import { getRequestLang } from "@/lib/i18n/lang";
import { getSiteUrl } from "@/lib/siteUrl";

const TITLE = { en: "Cookie Policy", es: "Política de Cookies" };

export async function generateMetadata(): Promise<Metadata> {
  const lang = (await getRequestLang()) === "es" ? "es" : "en";
  return { title: TITLE[lang], alternates: { canonical: `${getSiteUrl()}/cookies` } };
}

export default async function Page() {
  const lang = (await getRequestLang()) === "es" ? "es" : "en";
  return (
    <LegalDocument title={TITLE[lang]} lang={lang}>
      {lang === "es" ? <CookiesEs /> : <CookiesEn />}
    </LegalDocument>
  );
}
