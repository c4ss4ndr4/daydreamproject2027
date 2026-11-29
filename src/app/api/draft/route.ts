import { draftMode } from "next/headers";
import { redirect } from "next/navigation";
import { hmac, requireSecret, safeEqual } from "@/lib/signing";

/**
 * The WordPress "Preview" button opens:
 *   /api/draft?kind=project&id=123&expires=1795077708&sig=<HMAC-SHA256("123|1795077708", DAYDREAM_PREVIEW_SECRET)>
 * A valid, unexpired link turns on Draft Mode and opens /preview/<kind>/<id>.
 * The redirect target is built from the validated kind and number only, so it can't be
 * pointed anywhere else.
 */
export async function GET(request: Request) {
  const secret = requireSecret("DAYDREAM_PREVIEW_SECRET");
  if (!secret) return new Response("Previews are not configured.", { status: 503 });

  const params = new URL(request.url).searchParams;
  const kind = params.get("kind");
  const id = Number(params.get("id"));
  const expires = Number(params.get("expires"));
  const sig = params.get("sig") ?? "";

  if ((kind !== "project" && kind !== "product") || !Number.isInteger(id) || id <= 0 || !Number.isInteger(expires)) {
    return new Response("Invalid preview link.", { status: 400 });
  }
  if (expires < Math.floor(Date.now() / 1000)) {
    return new Response("This preview link has expired. Press Preview in WordPress again.", { status: 401 });
  }
  if (!safeEqual(sig, hmac(secret, `${id}|${expires}`))) {
    return new Response("Invalid preview link.", { status: 401 });
  }

  (await draftMode()).enable();
  redirect(`/preview/${kind}/${id}`);
}
