/**
 * Sample content for running the site before WordPress is connected (DAYDREAM_WP_URL unset).
 *
 * Every fact here comes from Cassandra's existing portfolio or from what she has confirmed;
 * nothing is invented. Unknown fields stay null. Once WordPress is connected, this file is
 * not used at all.
 */
import type { Page, Product, Project, Term } from "./schema";

const term = (name: string): Term => ({
  name,
  slug: name.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
});

const CLIENT = term("Daydream client");
const AGENCY = term("Agency");
const INHOUSE = term("In-house");
const FAMILY = term("Family");

const p = (html: string) => ({ name: "core/paragraph", attrs: {}, html: `<p>${html}</p>`, innerBlocks: [] });

type Seed = Partial<Project> & Pick<Project, "slug" | "title" | "tier" | "context">;

function project(seed: Seed): Project {
  return {
    id: Math.abs([...seed.slug].reduce((h, c) => (h * 31 + c.charCodeAt(0)) | 0, 7)),
    status: "publish",
    summary: null,
    client: null,
    employer: null,
    role: null,
    yearStart: null,
    yearEnd: null,
    sort: 0,
    verified: true,
    featuredImage: null,
    services: [],
    technologies: [],
    industries: [],
    modified: "2026-11-29T00:00:00Z",
    externalUrl: null,
    urlStatus: null,
    archiveUrl: null,
    results: null,
    accessibility: null,
    credits: [],
    blocks: [],
    seo: { title: null, description: null },
    ...seed,
  };
}

export const sampleProjects: Project[] = [
  project({
    slug: "church-of-inquiry",
    title: "Church of Inquiry",
    tier: "featured",
    sort: 1,
    context: CLIENT,
    yearStart: 2025,
    role: "Design and development",
    summary: "A clean, content-first WordPress site for a curiosity-driven community.",
    technologies: ["WordPress", "HTML", "CSS", "JavaScript"].map(term),
    blocks: [
      p("Designed, developed and launched a clean, content-first WordPress site for a curiosity-driven community."),
      p("A modular homepage for gatherings, essays and resources; streamlined templates for long-form posts with clear typography; a newsletter signup and contact form. Accessibility and performance came first, for fast, readable pages on any device."),
    ],
  }),
  project({
    slug: "method-homepage",
    title: "Method homepage and Lisa Congdon collaboration",
    tier: "featured",
    sort: 3,
    context: INHOUSE,
    employer: "SC Johnson",
    yearStart: 2021,
    role: "IT web developer",
    summary: "A redesign of the Method homepage, alongside landing pages for the Method x Lisa Congdon collection at Target.",
    technologies: ["WordPress", "HTML", "CSS", "JavaScript", "Figma"].map(term),
    blocks: [
      p("The homepage hadn't been redesigned since the site launched in 2012. The streamlined version featured video from the “Method for Change” campaign."),
      p("It launched alongside landing pages for the Method x Lisa Congdon limited-edition hand soap, sold exclusively at Target, built to be responsive across devices and accessible."),
    ],
  }),
  project({
    slug: "babyganics",
    title: "babyganics",
    tier: "featured",
    sort: 4,
    context: INHOUSE,
    employer: "SC Johnson",
    yearStart: 2021,
    role: "IT web developer",
    summary: "Landing pages for the Kids, Tots and Babies sections of the redesigned babyganics.com.",
    technologies: ["Site Leaf", "Jekyll", "JavaScript", "MySQL", "Figma"].map(term),
    blocks: [
      p("As part of the upgrade and redesign of babyganics.com, I built the landing pages for the Kids, Tots and Babies sections."),
    ],
  }),
  project({
    slug: "zonda",
    title: "Elevate Conference event site",
    tier: "featured",
    sort: 2,
    context: INHOUSE,
    employer: "Zonda",
    yearStart: 2023,
    role: "Senior WordPress developer",
    summary: "An event page for the Elevate Conference hosted by Livabl, built from a custom Webflow template.",
    technologies: ["Webflow", "CSS", "JavaScript", "Figma"].map(term),
    blocks: [p("Crafted the event page for the Elevate Conference hosted by Livabl, working from a custom template with Webflow collections, custom CSS and dynamic elements.")],
  }),
  project({
    slug: "kevin-wakelin",
    title: "Kevin Wakelin",
    tier: "standard",
    context: AGENCY,
    employer: "WebSight Design",
    yearStart: 2017,
    role: "Presentation layer engineer",
    summary: "A real estate site where each property detail page is a mini-site of its own.",
    technologies: ["Yii", "PHP", "HTML", "CSS", "JavaScript"].map(term),
    blocks: [p("The project started with the client's signature color bar and took off from there. Each property detail page is a property mini-site in itself.")],
  }),
  project({
    slug: "liberty-puzzles",
    title: "Liberty Puzzles",
    tier: "standard",
    context: AGENCY,
    employer: "WebSight Design",
    yearStart: 2016,
    role: "Presentation layer engineer",
    summary: "The site for a maker of hand-designed wooden jigsaw puzzles, with over 500 puzzles.",
    technologies: ["Yii", "PHP", "HTML", "CSS", "JavaScript"].map(term),
  }),
  project({
    slug: "rancho-piccolo",
    title: "Rancho Piccolo",
    tier: "standard",
    context: CLIENT,
    yearStart: 2014,
    role: "Migration and redesign",
    summary: "Two years of blog posts and a year of podcasts, rescued and rebuilt with custom post types.",
    technologies: ["WordPress", "PHP"].map(term),
    blocks: [
      p("The existing content management system was disabled by the ISP. I migrated two years of blog entries and a year of podcasts to a new WordPress site, with custom post types and custom fields so recipes, newsletters and podcasts can be organized and searched individually."),
    ],
  }),
  project({
    slug: "asia-society-exhibits-microsites",
    title: "Asia Society exhibit microsites",
    tier: "archive",
    context: CLIENT,
    yearStart: 2012,
    role: "Custom WordPress templates",
    summary: "Templates for the museum's Tagore and U-Ram exhibit microsites.",
  }),
  project({
    slug: "bbi-engineering",
    title: "BBI Engineering",
    tier: "archive",
    context: CLIENT,
    yearStart: 2009,
    role: "Information architecture, templates and CMS",
    summary: "IA, wireframes, four WordPress templates and documentation for a 70-page site.",
  }),
  project({
    slug: "the-aphrodite-project",
    title: "The Aphrodite Project: Platforms",
    tier: "archive",
    context: CLIENT,
    yearStart: 2006,
    role: "Information architecture, design and development",
    summary: "An Eyebeam artist-in-residence project with artist Norene Leddy. The site is still live.",
    externalUrl: "http://theaphroditeproject.tv",
    urlStatus: "live",
    credits: [
      { name: "Norene Leddy", role: "Artist" },
      { name: "Eyebeam", role: "Residency" },
    ],
    blocks: [
      p("Norene Leddy and I decided to let the content of the project dictate the context. Working with the theme of duality, I created graphic elements and mirrored them as often as possible."),
      p("I made a site map and wireframe first and used them as the outline for the build. The site is hand-coded with a table-less layout and PHP includes."),
    ],
  }),
  project({
    slug: "mccall-river-lodge",
    title: "McCall River Lodge",
    tier: "archive",
    context: FAMILY,
    yearStart: 2006,
    role: "Design and code",
    summary: "A brochure site for the cabin my dad built in McCall, Idaho.",
  }),
  project({
    slug: "otg-consulting",
    title: "OTG Consulting",
    tier: "archive",
    context: CLIENT,
    yearStart: 2003,
    role: "Design and code",
    summary: "My first paid website: a reseller of bio-diesel bus and engine conversion kits.",
    blocks: [p("For an eco-conscious look, the site used spinning windmills.")],
  }),
];

export const sampleProducts: Product[] = [
  {
    id: 9001,
    slug: "demo-day",
    status: "publish",
    title: "[Product name]",
    summary:
      "An app for in-store demo teams. It turns brand training decks and event schedules into one dashboard for each shift. An AI version is in development.",
    tagline: null,
    stage: "in_development",
    visible: true,
    featuredImage: null,
    cta: null,
    modified: "2026-11-29T00:00:00Z",
    audience: null,
    blocks: [],
    seo: { title: null, description: null },
  },
];

export const samplePages: Record<string, Page> = {
  studio: {
    slug: "studio",
    title: "Studio",
    html:
      "<p>Daydream Project began in 2005 as my master's thesis at NYU's Interactive Telecommunications Program, about how people would make and share their own media. It has been my studio ever since.</p>" +
      "<p>I built my first website in 2000. I build accessible, fast websites in WordPress and beyond, and I've brought brand sites up to WCAG 2.1 AA.</p>",
  },
};
