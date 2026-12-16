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
| Hosting | Netlify (frontend) + DreamHost shared hosting (WordPress) |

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

Set these in Netlify (Site configuration → Environment variables) and in `.env.local` for local work. They are never committed; see `.env.example`.

| Variable | Purpose |
|---|---|
| `DAYDREAM_WP_URL` | WordPress site URL. Unset means sample content. |
| `DAYDREAM_WP_USER` | WordPress user for reading drafts (an Editor, not an admin) |
| `DAYDREAM_WP_APP_PASSWORD` | That user's Application Password |
| `DAYDREAM_REVALIDATE_SECRET` | Shared with WordPress; signs publish webhooks |
| `DAYDREAM_PREVIEW_SECRET` | Shared with WordPress; signs preview links |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL for metadata and the sitemap. Unset means Netlify's site URL. |

Make each secret with `openssl rand -hex 32`.

The WordPress side needs these in `wp-config.php`:

```php
define( 'DAYDREAM_FRONTEND_URL', 'https://your-site.netlify.app' );
define( 'DAYDREAM_REVALIDATE_SECRET', '…same value as Netlify…' );
define( 'DAYDREAM_PREVIEW_SECRET', '…same value as Netlify…' );
```

## Deploying

WordPress stays on DreamHost shared hosting, which runs PHP but not Node.js. The public site runs on Netlify, which supports Next.js 16 with no extra configuration. The two talk over the REST API.

**First time:**

1. Sign up at netlify.com with your GitHub account.
2. **Add new project → Import an existing project → GitHub**, then choose `daydreamproject2027`. Netlify detects Next.js; keep its suggested settings. The Node version comes from `.nvmrc`.
3. Before deploying, add the environment variables above (Site configuration → Environment variables). Leave `NEXT_PUBLIC_SITE_URL` empty until there's a real domain.
4. Deploy. Copy the site URL (`https://<name>.netlify.app`).
5. On DreamHost, edit `wp-config.php` (SFTP, or the File Manager in the DreamHost panel) and add the three `define` lines above, using that URL and the same two secrets.
6. Test: edit a project in WordPress, publish it, and reload it on the Netlify URL. Then try **Preview** on a draft.

**Everyday:**

- A push to `main` deploys production. Any other branch or pull request gets its own preview URL, which is kept out of search results.
- Publishing in WordPress doesn't trigger a deploy. It refreshes the changed pages on the live site directly.
- If a WordPress edit doesn't show up on the live site, the publish webhook didn't arrive. A new production deploy rebuilds every page with the current WordPress content.
- Netlify's free plan has a monthly credit allowance, and each production deploy uses some of it. Test on branches and merge to `main` in batches. If it runs low, the Personal plan is the next step up.

**Going live on a domain:**

1. In Netlify, go to Domain management → Add a domain.
2. Netlify shows the DNS records to add. Add them where the domain's DNS is managed (the DreamHost panel, if the domain is registered there). Leave email (MX) records alone.
3. Once HTTPS is active, set `NEXT_PUBLIC_SITE_URL` to the domain and update `DAYDREAM_FRONTEND_URL` in `wp-config.php` to match.

## Redirects from the old site

Old portfolio URLs keep working (see `next.config.ts`): `/portfolio/*` goes to `/work/*`, `/about` to `/studio`, and `/contact` to `/studio#contact`.

## Quality checks

Before merging visual changes:

- `npm run lint && npm run typecheck && npm run build`
- Check each page at 375px and 1440px wide, with the keyboard only, and with reduced motion on.
- Run Lighthouse and axe. Current baseline: accessibility, best practices and SEO all 100; performance 94 to 99; CLS 0.

All animation is short and finite (none runs longer than five seconds) and is skipped when the visitor prefers reduced motion.
