/** The public URL of the site, used for metadata, the sitemap and canonical links. */
export function siteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, "");
  // Netlify: URL is the production site, DEPLOY_PRIME_URL the branch or deploy-preview URL.
  const netlify = process.env.CONTEXT === "production" ? process.env.URL : process.env.DEPLOY_PRIME_URL;
  return (netlify ?? "http://localhost:3000").replace(/\/+$/, "");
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
