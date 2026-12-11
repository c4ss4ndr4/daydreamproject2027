/**
 * Everything pages need from the CMS. Published content is cached (`'use cache'`) and tagged,
 * so a publish in WordPress refreshes only the affected pages via /api/revalidate.
 *
 * Without DAYDREAM_WP_URL the site runs on sample content, so it can be previewed before
 * WordPress is connected.
 */
import { cacheLife, cacheTag } from "next/cache";
import { z } from "zod";
import { type Block, Page, Preview, Product, ProductSummary, Project, ProjectSummary, type Tier } from "./schema";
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
  const project = await wpGet(`/daydream/v1/projects/${encodeURIComponent(slug)}`, Project);
  return project ? { ...project, blocks: project.blocks.map(localizeBlock) } : null;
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

const WpSitePage = z.object({ slug: z.string(), title: z.string(), html: z.string() });

/**
 * The Studio or Lab page from WordPress (Published or Private: Private keeps it off the old
 * site's public pages). Until it exists, the approved starter text is used instead of a blank.
 */
export async function getPage(slug: "studio" | "lab") {
  "use cache";
  cacheLife("days");
  cacheTag(tags.page(slug));

  if (usingSampleContent()) return samplePages[slug] ?? null;
  const page = await wpGet(`/daydream/v1/page/${slug}`, WpSitePage);
  if (page && page.html.trim()) return Page.parse({ ...page, html: localizeLinks(page.html) });
  return samplePages[slug] ?? null;
}

/**
 * Links to project pages on the old site (…/portfolio/<slug>/) point to this site's
 * /work/<slug> instead, so visitors stay on Daydream. Other links are left as written.
 */
function localizeLinks(html: string): string {
  const base = wpBaseUrl();
  if (!base) return html;
  const host = new URL(base).host.replace(/^www\./, "").replace(/\./g, "\\.");
  const pattern = new RegExp(`href=(["'])https?://(?:www\\.)?${host}/portfolio/([a-z0-9-]+)/?(["'])`, "g");
  return html.replace(pattern, (_m, q1: string, slug: string, q2: string) => `href=${q1}/work/${slug}${q2}`);
}

function localizeBlock(block: Block): Block {
  return { ...block, html: localizeLinks(block.html), innerBlocks: block.innerBlocks.map(localizeBlock) };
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
