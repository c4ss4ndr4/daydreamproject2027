import { revalidateTag } from "next/cache";
import { z } from "zod";
import { tags } from "@/lib/content";
import { hmac, requireSecret, safeEqual } from "@/lib/signing";

/**
 * Called by daydream-core whenever a project, product, writing post or tag changes.
 * The body is signed: X-Daydream-Signature: sha256=<HMAC-SHA256(body, DAYDREAM_REVALIDATE_SECRET)>.
 * Requests older than five minutes are rejected so a captured request can't be replayed later.
 */

const MAX_AGE_SECONDS = 300;

const Change = z.object({
  kind: z.enum(["project", "product", "writing", "taxonomy"]),
  slug: z.string().optional(),
  previousSlug: z.string().optional(),
});
const Body = z.object({ timestamp: z.number(), changes: z.array(Change).max(200) });

export async function POST(request: Request) {
  const secret = requireSecret("DAYDREAM_REVALIDATE_SECRET");
  if (!secret) return Response.json({ error: "Revalidation is not configured." }, { status: 503 });

  const raw = await request.text();
  const header = request.headers.get("x-daydream-signature") ?? "";
  const given = header.startsWith("sha256=") ? header.slice(7) : "";
  if (!given || !safeEqual(given, hmac(secret, raw))) {
    return Response.json({ error: "Invalid signature." }, { status: 401 });
  }

  let json: unknown;
  try {
    json = JSON.parse(raw);
  } catch {
    return Response.json({ error: "Invalid JSON." }, { status: 400 });
  }
  const parsed = Body.safeParse(json);
  if (!parsed.success) return Response.json({ error: "Invalid body." }, { status: 400 });

  const age = Math.floor(Date.now() / 1000) - parsed.data.timestamp;
  if (age > MAX_AGE_SECONDS || age < -60) {
    return Response.json({ error: "Request expired." }, { status: 401 });
  }

  const toRevalidate = new Set<string>();
  for (const change of parsed.data.changes) {
    const slugs = [change.slug, change.previousSlug].filter((s): s is string => Boolean(s)).map((s) => s.replace(/__trashed$/, ""));
    switch (change.kind) {
      case "project":
        toRevalidate.add(tags.projects);
        slugs.forEach((s) => toRevalidate.add(tags.project(s)));
        break;
      case "product":
        toRevalidate.add(tags.products);
        slugs.forEach((s) => toRevalidate.add(tags.product(s)));
        break;
      case "taxonomy":
        // A renamed tag can appear on any project.
        toRevalidate.add(tags.projects);
        break;
      case "writing":
        slugs.forEach((s) => toRevalidate.add(tags.page(s)));
        break;
    }
  }

  // A webhook can't use updateTag, so expire immediately: the next visitor gets fresh content.
  for (const tag of toRevalidate) revalidateTag(tag, { expire: 0 });

  return Response.json({ revalidated: [...toRevalidate] });
}
