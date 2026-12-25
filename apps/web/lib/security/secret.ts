import { createHash } from "node:crypto";

export const LEGACY_DEV_SECRET = "dev-only-change-me";

/**
 * Key material for cookies, links and stored answers. SESSION_SECRET was never
 * set in production, so everything was signed with the default above — which is
 * public in this repository. When it is missing, derive a private key from a
 * secret that production does have instead of falling back to a known one.
 */
export function appSecret(purpose: string): string {
  if (process.env.SESSION_SECRET) return process.env.SESSION_SECRET;
  const base = process.env.CRON_SECRET;
  if (base) return createHash("sha256").update(`inner:${purpose}:${base}`).digest("hex");
  return LEGACY_DEV_SECRET;
}
