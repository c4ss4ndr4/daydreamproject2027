import "server-only";
import { z } from "zod";

/**
 * Low-level WordPress access. Server-only: credentials never reach the browser.
 *
 * Settings (environment variables, set in Netlify; see .env.example):
 *   DAYDREAM_WP_URL           https://cassandr.amarshall.site (unset = sample content)
 *   DAYDREAM_WP_USER          WordPress username for previews
 *   DAYDREAM_WP_APP_PASSWORD  an Application Password for that user, used only to read drafts
 */

const TIMEOUT_MS = 8000;

export function wpBaseUrl(): string | null {
  const url = process.env.DAYDREAM_WP_URL?.trim();
  return url ? url.replace(/\/+$/, "") : null;
}

export class WordPressError extends Error {
  constructor(
    message: string,
    readonly status?: number,
  ) {
    super(message);
    this.name = "WordPressError";
  }
}

/**
 * GET a REST route and validate it. `route` is a path like "/daydream/v1/projects".
 * Returns null on 404 so callers can show "not found"; throws on anything else so a cached
 * page keeps its last good version instead of being replaced by an error.
 */
export async function wpGet<T>(
  route: string,
  schema: z.ZodType<T>,
  { auth = false }: { auth?: boolean } = {},
): Promise<T | null> {
  const base = wpBaseUrl();
  if (!base) throw new WordPressError("DAYDREAM_WP_URL is not set.");

  // ?rest_route= works whether or not pretty permalinks are on.
  const [path, query = ""] = route.split("?");
  const url = `${base}/?rest_route=${encodeURIComponent(path)}${query ? `&${query}` : ""}`;

  const headers: HeadersInit = { Accept: "application/json" };
  if (auth) {
    const user = process.env.DAYDREAM_WP_USER;
    const pass = process.env.DAYDREAM_WP_APP_PASSWORD;
    if (!user || !pass) throw new WordPressError("Preview credentials are not set.");
    headers.Authorization = `Basic ${Buffer.from(`${user}:${pass.replace(/\s+/g, "")}`).toString("base64")}`;
  }

  let res: Response;
  try {
    res = await fetch(url, { headers, signal: AbortSignal.timeout(TIMEOUT_MS), cache: "no-store" });
  } catch (err) {
    throw new WordPressError(`WordPress did not respond (${(err as Error).name}).`);
  }

  if (res.status === 404) return null;
  if (!res.ok) throw new WordPressError(`WordPress returned HTTP ${res.status} for ${path}.`, res.status);

  const parsed = schema.safeParse(await res.json());
  if (!parsed.success) {
    throw new WordPressError(`Unexpected data from ${path}: ${z.prettifyError(parsed.error)}`);
  }
  return parsed.data;
}
