import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  // Netlify branch and deploy-preview builds are public URLs; keep them out of search results.
  // CONTEXT is unset locally and on other hosts, which counts as production.
  const context = process.env.CONTEXT;
  if (context && context !== "production") {
    return { rules: [{ userAgent: "*", disallow: "/" }] };
  }
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/", "/preview/"] }],
    sitemap: `${siteUrl()}/sitemap.xml`,
  };
}
