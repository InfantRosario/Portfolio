import { site } from "@/config/site";

/** Canonical origin: config first, then env (NEXT_PUBLIC_SITE_URL), then Vercel's production domain, then localhost. */
export function siteUrl(): string {
  if (site.url !== "PLACEHOLDER") return site.url.replace(/\/$/, "");
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  return "http://localhost:3000";
}
