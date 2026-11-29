/**
 * The shape of everything the Daydream site reads from WordPress (daydream-core's /daydream/v1
 * endpoints). Every response is parsed here, so a malformed response fails loudly at the edge
 * instead of rendering a broken page. TypeScript types are inferred from these schemas, so the
 * data and the UI share one definition.
 */
import { z } from "zod";

export const Term = z.object({ slug: z.string(), name: z.string() });

export const ImageSize = z.object({ url: z.string(), width: z.number(), height: z.number() });

export const Image = z.object({
  id: z.number(),
  url: z.string(),
  width: z.number(),
  height: z.number(),
  alt: z.string(),
  caption: z.string().default(""),
  sizes: z.record(z.string(), ImageSize).default({}),
});

export type Block = {
  name: string;
  attrs: Record<string, unknown>;
  html: string;
  innerBlocks: Block[];
  image?: z.infer<typeof Image> | null;
};

export const Block: z.ZodType<Block> = z.lazy(() =>
  z.object({
    name: z.string(),
    attrs: z.record(z.string(), z.unknown()).default({}),
    html: z.string(),
    innerBlocks: z.array(Block).default([]),
    image: Image.nullable().optional(),
  }),
);

export const Seo = z.object({
  title: z.string().nullable(),
  description: z.string().nullable(),
});

export const Tier = z.enum(["featured", "standard", "archive"]);

export const ProjectSummary = z.object({
  id: z.number(),
  slug: z.string(),
  status: z.string(),
  title: z.string(),
  summary: z.string().nullable(),
  client: z.string().nullable(),
  employer: z.string().nullable(),
  role: z.string().nullable(),
  context: Term.nullable(),
  yearStart: z.number().nullable(),
  yearEnd: z.number().nullable(),
  tier: Tier,
  sort: z.number(),
  verified: z.boolean(),
  featuredImage: Image.nullable(),
  services: z.array(Term),
  technologies: z.array(Term),
  industries: z.array(Term),
  modified: z.string(),
});

export const Credit = z.object({ name: z.string(), role: z.string() });

export const Project = ProjectSummary.extend({
  externalUrl: z.string().nullable(),
  urlStatus: z.enum(["live", "offline", "archived"]).nullable(),
  archiveUrl: z.string().nullable(),
  results: z.string().nullable(),
  accessibility: z.string().nullable(),
  credits: z.array(Credit),
  blocks: z.array(Block),
  seo: Seo,
  legacyUrl: z.string().optional(),
});

export const Stage = z.enum(["exploring", "in_development", "available"]);

export const ProductSummary = z.object({
  id: z.number(),
  slug: z.string(),
  status: z.string(),
  title: z.string(),
  summary: z.string().nullable(),
  tagline: z.string().nullable(),
  stage: Stage,
  visible: z.boolean(),
  featuredImage: Image.nullable(),
  cta: z.object({ label: z.string(), url: z.string() }).nullable(),
  modified: z.string(),
});

export const Product = ProductSummary.extend({
  audience: z.string().nullable(),
  blocks: z.array(Block),
  seo: Seo,
});

export const Preview = z.discriminatedUnion("kind", [
  Project.extend({ kind: z.literal("project") }),
  Product.extend({ kind: z.literal("product") }),
]);

/** A core WordPress page (Studio, Contact), read from /wp/v2/pages. */
export const Page = z.object({
  slug: z.string(),
  title: z.string(),
  html: z.string(),
});

export type Term = z.infer<typeof Term>;
export type Image = z.infer<typeof Image>;
export type ProjectSummary = z.infer<typeof ProjectSummary>;
export type Project = z.infer<typeof Project>;
export type ProductSummary = z.infer<typeof ProductSummary>;
export type Product = z.infer<typeof Product>;
export type Preview = z.infer<typeof Preview>;
export type Page = z.infer<typeof Page>;
export type Tier = z.infer<typeof Tier>;
export type Stage = z.infer<typeof Stage>;
