import type { MetadataRoute } from "next";
import { getProducts, getProjects } from "@/lib/content";
import { siteUrl } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteUrl();
  const [projects, products] = await Promise.all([getProjects(["featured", "standard", "archive"]), getProducts()]);
  return [
    ...["", "/work", "/archive", "/lab", "/studio"].map((path) => ({ url: `${base}${path}` })),
    ...projects.map((p) => ({ url: `${base}/work/${p.slug}`, lastModified: p.modified })),
    ...products.map((p) => ({ url: `${base}/lab/${p.slug}`, lastModified: p.modified })),
  ];
}
