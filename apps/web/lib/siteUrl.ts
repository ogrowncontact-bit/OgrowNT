/**
 * Public base URL of the site.
 * Order: APP_BASE_URL (set by hand) → Vercel's production domain → Vercel's
 * deployment URL → localhost (local dev only). Without this, sitemap,
 * canonical tags, OG images and links inside customer emails pointed to
 * localhost in production.
 */
export function getSiteUrl(): string {
  if (process.env.APP_BASE_URL) return process.env.APP_BASE_URL.replace(/\/$/, "");
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return "http://localhost:3000";
}
