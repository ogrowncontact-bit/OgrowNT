import { cookies, headers } from "next/headers";

/**
 * Site language. English is the default; Portuguese is served to visitors
 * (and Spanish) to visitors whose browser prefers it (Accept-Language) or who chose it via ?lang=
 * (stored in the inner_lang cookie by middleware.ts).
 */
export type Lang = "en" | "pt" | "es";
export const SUPPORTED_LANGS: readonly Lang[] = ["en", "pt", "es"] as const;
export const LANG_COOKIE = "inner_lang";

export function isLang(value: unknown): value is Lang {
  return typeof value === "string" && (SUPPORTED_LANGS as readonly string[]).includes(value);
}

export function pickLangFromHeader(acceptLanguage: string | null | undefined): Lang {
  const tags = (acceptLanguage ?? "")
    .split(",")
    .map((part) => part.trim().split(";")[0]?.slice(0, 2).toLowerCase())
    .filter(Boolean);
  for (const tag of tags) {
    if (tag === "pt") return "pt";
    if (tag === "es") return "es";
    if (tag === "en") return "en";
  }
  return "en";
}

/** Safe outside a request (cron, scripts): falls back to English. */
export async function getRequestLang(): Promise<Lang> {
  try {
    const cookieStore = await cookies();
    const chosen = cookieStore.get(LANG_COOKIE)?.value;
    if (isLang(chosen)) return chosen;
    const headerStore = await headers();
    return pickLangFromHeader(headerStore.get("accept-language"));
  } catch {
    return "en";
  }
}
