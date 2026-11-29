import { draftMode } from "next/headers";
import { redirect } from "next/navigation";

async function exitPreview() {
  "use server";
  (await draftMode()).disable();
  redirect("/");
}

/** Shown on every page while Cassandra is previewing a draft from WordPress. */
export async function PreviewBanner() {
  const { isEnabled } = await draftMode();
  if (!isEnabled) return null;
  return (
    <aside role="status" className="on-ink flex flex-wrap items-center justify-center gap-4 bg-ink px-6 py-3 text-page">
      <span>You’re previewing a draft. Visitors don’t see this version.</span>
      <form action={exitPreview}>
        <button type="submit" className="btn btn-light px-4 py-1.5 text-[1rem]">
          Exit preview
        </button>
      </form>
    </aside>
  );
}
