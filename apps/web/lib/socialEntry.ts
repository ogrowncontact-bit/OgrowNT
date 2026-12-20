import { headers } from "next/headers";

const SOCIAL_HOSTS = ["instagram.com", "pinterest.com", "pin.it"];
const SOCIAL_SOURCES = ["instagram", "pinterest"];

export type SearchParams = Record<string, string | string[] | undefined>;

/** True when the visitor arrived from one of our social profiles/posts (by utm_source or Referer). */
export function isSocialEntry(referer: string | null, params: SearchParams): boolean {
  const source = params.utm_source;
  if (typeof source === "string" && SOCIAL_SOURCES.includes(source.toLowerCase())) return true;
  if (!referer) return false;
  try {
    const host = new URL(referer).hostname.toLowerCase();
    // Pinterest also uses country domains (pinterest.es, pinterest.co.uk, br.pinterest.com).
    return SOCIAL_HOSTS.some((h) => host === h || host.endsWith(`.${h}`)) || /(^|\.)pinterest\.[a-z]{2,3}(\.[a-z]{2})?$/.test(host);
  } catch {
    return false;
  }
}

/** Link that skips the landing page and opens the first question, keeping lang/utm. */
export function directStartHref(slug: string, params: SearchParams): string {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (typeof value === "string") query.set(key, value);
  }
  const qs = query.toString();
  return `/${slug}/start${qs ? `?${qs}` : ""}`;
}

/** Where to send this visitor if they came from social, or null to show the normal page. */
export async function socialStartHref(slug: string, params: SearchParams): Promise<string | null> {
  const referer = (await headers()).get("referer");
  return isSocialEntry(referer, params) ? directStartHref(slug, params) : null;
}
