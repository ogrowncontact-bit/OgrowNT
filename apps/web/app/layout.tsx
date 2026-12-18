import type { Metadata, Viewport } from "next";
import "./globals.css";
import { DM_Serif_Display, DM_Sans } from "next/font/google";

const dmSerif = DM_Serif_Display({ weight: "400", subsets: ["latin", "latin-ext"], variable: "--font-dm-serif", display: "swap" });
const dmSans = DM_Sans({ subsets: ["latin", "latin-ext"], variable: "--font-dm-sans", display: "swap" });
import { getSiteUrl } from "@/lib/siteUrl";
import { MetaPixel } from "@/components/MetaPixel";

const title = "INNER — Discover what makes you, you.";
const description = "A short, adaptive conversation that reveals a pattern in how you relate to others.";

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: { default: title, template: "%s — INNER" },
  description,
  openGraph: {
    title,
    description,
    siteName: "INNER",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  other: {
    "p:domain_verify": "aadafd2152a18b5bd3de18f4075de714",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${dmSerif.variable} ${dmSans.variable}`}>
      <body>
        <MetaPixel />
        {children}
      </body>
    </html>
  );
}
