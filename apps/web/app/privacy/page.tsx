import { PrivacyRequestForm } from "@/components/PrivacyRequestForm";
import { getRequestLang } from "@/lib/i18n/lang";
import { getPages } from "@/lib/i18n/pages";

export const metadata = { robots: { index: false, follow: false } };

export default async function PrivacyPage() {
  return <PrivacyRequestForm t={getPages(await getRequestLang()).privacyForm} />;
}
