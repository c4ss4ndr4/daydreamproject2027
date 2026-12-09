/**
 * Everything pages need from the CMS. Published content is cached (`'use cache'`) and tagged,
 * so a publish in WordPress refreshes only the affected pages via /api/revalidate.
 *
 * Without DAYDREAM_WP_URL the site runs on sample content, so it can be previewed before
 * WordPress is connected.
 */
import { cacheLife, cacheTag } from "next/cache";
import { z } from "zod";
import { Page, Preview, Product, ProductSummary, Project, ProjectSummary, type Tier } from "./schema";
import { samplePages, sampleProducts, sampleProjects } from "./sample";
import { wpBaseUrl, wpGet } from "./wordpress";

export * from "./schema";

export const tags = {
  projects: "projects",
  project: (slug: string) => `project:${slug}`,
  products: "products",
  product: (slug: string) => `product:${slug}`,
  page: (slug: string) => `page:${slug}`,
};

export function usingSampleContent(): boolean {
  return wpBaseUrl() === null;
}

// Zod drops keys the summary schema doesn't list.
const toSummary = (project: Project) => ProjectSummary.parse(project);

export async function getProjects(tiers: Tier[] = ["featured", "standard"]) {
  "use cache";
  cacheLife("days");
  cacheTag(tags.projects);

  if (usingSampleContent()) {
    return sampleProjects.filter((p) => tiers.includes(p.tier)).map(toSummary);
  }
  return (await wpGet(`/daydream/v1/projects?tier=${tiers.join(",")}`, z.array(ProjectSummary))) ?? [];
}

export async function getProject(slug: string) {
  "use cache";
  cacheLife("days");
  cacheTag(tags.project(slug));

  if (usingSampleContent()) return sampleProjects.find((p) => p.slug === slug) ?? null;
  return wpGet(`/daydream/v1/projects/${encodeURIComponent(slug)}`, Project);
}

export async function getProducts() {
  "use cache";
  cacheLife("days");
  cacheTag(tags.products);

  if (usingSampleContent()) {
    return sampleProducts.map((product) => ProductSummary.parse(product));
  }
  return (await wpGet("/daydream/v1/products", z.array(ProductSummary))) ?? [];
}

export async function getProduct(slug: string) {
  "use cache";
  cacheLife("days");
  cacheTag(tags.product(slug));

  if (usingSampleContent()) return sampleProducts.find((p) => p.slug === slug) ?? null;
  return wpGet(`/daydream/v1/products/${encodeURIComponent(slug)}`, Product);
}

const WpPage = z.array(
  z.object({
    slug: z.string(),
    title: z.object({ rendered: z.string() }),
    content: z.object({ rendered: z.string() }),
  }),
);

/** A core WordPress page by slug (e.g. "studio"). */
export async function getPage(slug: string) {
  "use cache";
  cacheLife("days");
  cacheTag(tags.page(slug));

  if (usingSampleContent()) return samplePages[slug] ?? null;
  const pages = await wpGet(`/wp/v2/pages?slug=${encodeURIComponent(slug)}&_fields=slug,title,content`, WpPage);
  const page = pages?.[0];
  if (page) return Page.parse({ slug: page.slug, title: page.title.rendered, html: page.content.rendered });
  // Until the page exists in WordPress, keep the approved starter text rather than a blank page.
  return samplePages[slug] ?? null;
}

/**
 * A draft project or product by ID, for previews. Never cached; needs the Application Password.
 * Call only after checking that Draft Mode is on.
 */
export async function getPreview(id: number) {
  if (usingSampleContent()) {
    const project = sampleProjects.find((p) => p.id === id);
    if (project) return { kind: "project" as const, ...project };
    const product = sampleProducts.find((p) => p.id === id);
    return product ? { kind: "product" as const, ...product } : null;
  }
  return wpGet(`/daydream/v1/preview/${id}`, Preview, { auth: true });
}
