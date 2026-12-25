import { AccessRequestForm } from "@/components/AccessRequestForm";
import { getRequestLang } from "@/lib/i18n/lang";

export const metadata = { robots: { index: false, follow: false } };

export default async function AccessPage() {
  return <AccessRequestForm lang={await getRequestLang()} />;
}
