/** The public URL of the site, used for metadata, the sitemap and canonical links. */
export function siteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;
  return vercel ? `https://${vercel}` : "http://localhost:3000";
}

/** "2021", "2007–2009" or null. */
export function years(start: number | null, end: number | null): string | null {
  if (!start) return null;
  if (!end || end === start) return String(start);
  return `${start}–${end}`;
}

export const nav = [
  { href: "/work", label: "Work" },
  { href: "/lab", label: "Lab" },
  { href: "/studio", label: "Studio" },
] as const;
