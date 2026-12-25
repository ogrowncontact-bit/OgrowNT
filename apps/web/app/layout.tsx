import type { Metadata, Viewport } from "next";
import "./globals.css";
import { DM_Serif_Display, DM_Sans } from "next/font/google";

const dmSerif = DM_Serif_Display({ weight: "400", subsets: ["latin", "latin-ext"], variable: "--font-dm-serif", display: "swap" });
const dmSans = DM_Sans({ subsets: ["latin", "latin-ext"], variable: "--font-dm-sans", display: "swap" });
import { getSiteUrl } from "@/lib/siteUrl";
import { MetaPixel } from "@/components/MetaPixel";

import { getRequestLang } from "@/lib/i18n/lang";
import { getPages } from "@/lib/i18n/pages";

export async function generateMetadata(): Promise<Metadata> {
  const { metaTitle: title, metaDescription: description } = getPages(await getRequestLang());
  return {
    metadataBase: new URL(getSiteUrl()),
    title: { default: title, template: "%s — INNER" },
    description,
    openGraph: { title, description, siteName: "INNER", type: "website" },
    twitter: { card: "summary_large_image", title, description },
    other: { "p:domain_verify": "aadafd2152a18b5bd3de18f4075de714" },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const lang = await getRequestLang();
  return (
    <html lang={lang} className={`${dmSerif.variable} ${dmSans.variable}`}>
      <body>
        <MetaPixel pixelId={process.env.NEXT_PUBLIC_META_PIXEL_ID} copy={getPages(lang).consent} />
        {children}
      </body>
    </html>
  );
}
