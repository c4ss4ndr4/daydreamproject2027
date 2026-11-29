# Daydream Project

The website of Daydream Project, the studio of Cassandra Marshall. It is a headless WordPress site:

- **WordPress** (cassandr.amarshall.site, with the `daydream-core` plugin) is where content is written and edited.
- **This app** (Next.js) is the public site. It reads that content over the WordPress REST API and renders it.

## Stack

| | |
|---|---|
| Framework | Next.js 16 (App Router, Cache Components) |
| UI | React 19, TypeScript, Tailwind CSS 4 |
| Motion | Motion (`motion/react`), with reduced-motion respected everywhere |
| Content | WordPress REST API + `daydream/v1` endpoints, validated with Zod |
| Fonts | Young Serif and Atkinson Hyperlegible, self-hosted with `next/font/local` |
| Hosting | Vercel |

## Getting started

Requires Node 20.9 or later.

```sh
npm install
npm run dev        # http://localhost:3000
```

With no `.env.local`, the site runs on **sample content** (`src/lib/content/sample.ts`): real project facts, no WordPress needed. This is handy for design work. To use live content, copy `.env.example` to `.env.local` and fill it in.

| Script | What it does |
|---|---|
| `npm run dev` | Local dev server (regenerates design tokens first) |
| `npm run build` | Production build (regenerates design tokens first) |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript, no output |
| `npm run tokens` | Regenerate `src/styles/tokens.css` from `design/tokens.json` |

## Design tokens

Colours, type sizes, radii and widths come from the Daydream design system. `design/tokens.json` is a copy of it, and `scripts/tokens-to-css.mjs` turns it into a Tailwind `@theme` block in `src/styles/tokens.css`. Classes such as `text-ink`, `bg-sky-noon`, `text-h1` and `max-w-content` come from there.

To change a token, edit `design/tokens.json` (or update the design system and copy the file over), then run `npm run tokens`. Never edit `tokens.css` by hand.

`design/art/` holds the original cloud and grass artwork. The optimised versions the site serves are in `public/art/`.

## Where things are

```
src/app/                 Routes: /, /work, /work/[slug], /archive, /lab, /lab/[slug], /studio
src/app/api/revalidate   Webhook WordPress calls after publishing
src/app/api/draft        Entry point for draft previews
src/app/preview/         Draft preview pages (draft mode only, never indexed)
src/components/          UI (sky header, grass footer, work list, context labels…)
src/lib/content/         Schemas, WordPress client, cached getters, sample content
next.config.ts           Image hosts, redirects from the old site, security headers
```

## How content stays fresh

Pages are cached for days and refreshed **on demand** when something changes in WordPress:

1. You publish, update or trash a page in WordPress.
2. `daydream-core` sends a signed POST to `/api/revalidate` listing what changed.
3. This app checks the signature (HMAC-SHA256 with `DAYDREAM_REVALIDATE_SECRET`) and rejects anything older than five minutes.
4. It expires the matching cache tags (`projects`, `project:<slug>`, `products`, `page:<slug>`…), so the next visitor gets the new version.

If an update doesn't appear, the Pages screen in WordPress shows a notice when the last webhook failed. Saving the page again retries.

**If WordPress is down**, visitors keep getting the cached pages: a refresh that fails leaves the last good version in place, and fetches give up after 8 seconds. The exception is a page whose cache was just cleared by a publish. If WordPress goes down at that exact moment, that page shows the error screen ("Try again") until WordPress is back.

## Draft previews

1. In the WordPress editor, use **Preview** as usual. `daydream-core` points it at this site for projects and Lab products.
2. WordPress makes a link to `/api/draft` signed with `DAYDREAM_PREVIEW_SECRET`, valid for ten minutes.
3. This app checks the signature, turns on draft mode and opens `/preview/<kind>/<id>`. That route reads the draft with the Application Password and is never cached.
4. A banner at the top shows you're in preview, with a button to leave.

## Environment variables

Set these in Vercel (Project → Settings → Environment Variables) and in `.env.local` for local work. They are never committed; see `.env.example`.

| Variable | Purpose |
|---|---|
| `DAYDREAM_WP_URL` | WordPress site URL. Unset means sample content. |
| `DAYDREAM_WP_USER` | WordPress user for reading drafts (an Editor, not an admin) |
| `DAYDREAM_WP_APP_PASSWORD` | That user's Application Password |
| `DAYDREAM_REVALIDATE_SECRET` | Shared with WordPress; signs publish webhooks |
| `DAYDREAM_PREVIEW_SECRET` | Shared with WordPress; signs preview links |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL for metadata and the sitemap |

Make each secret with `openssl rand -hex 32`.

The WordPress side needs these in `wp-config.php`:

```php
define( 'DAYDREAM_FRONTEND_URL', 'https://your-vercel-domain' );
define( 'DAYDREAM_REVALIDATE_SECRET', '…same value as Vercel…' );
define( 'DAYDREAM_PREVIEW_SECRET', '…same value as Vercel…' );
```

## Deploying

1. In Vercel, **Add New → Project** and import `c4ss4ndr4/daydreamproject2027`. The defaults for Next.js are right.
2. Add the environment variables above for Production and Preview.
3. Deploy. Every push to `main` deploys production; every other branch gets a preview URL.
4. Add `DAYDREAM_FRONTEND_URL` and the two secrets to WordPress, then publish a page and confirm it updates.
5. When the domain is ready, add it in Vercel → Domains and set `NEXT_PUBLIC_SITE_URL`.

## Redirects from the old site

Old portfolio URLs keep working (see `next.config.ts`): `/portfolio/*` goes to `/work/*`, `/about` to `/studio`, and `/contact` to `/studio#contact`.

## Quality checks

Before merging visual changes:

- `npm run lint && npm run typecheck && npm run build`
- Check each page at 375px and 1440px wide, with the keyboard only, and with reduced motion on.
- Run Lighthouse and axe. Current baseline: accessibility, best practices and SEO all 100; performance 94 to 99; CLS 0.

All animation is short and finite (none runs longer than five seconds) and is skipped when the visitor prefers reduced motion.
