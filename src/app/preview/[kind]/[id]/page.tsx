import type { Metadata } from "next";
import { draftMode } from "next/headers";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProductView } from "@/components/product-view";
import { ProjectView } from "@/components/project-view";
import { getPreview } from "@/lib/content";

export const metadata: Metadata = { title: "Preview", robots: { index: false, follow: false } };

/**
 * Draft previews, opened by /api/draft after it checks the signed link from WordPress.
 * Without Draft Mode this page doesn’t exist, so drafts can’t be reached directly.
 */
async function Draft({ params }: Pick<PageProps<"/preview/[kind]/[id]">, "params">) {
  const { isEnabled } = await draftMode();
  if (!isEnabled) notFound();

  const { kind, id } = await params;
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) notFound();

  const item = await getPreview(numericId);
  if (!item || item.kind !== kind) notFound();

  return item.kind === "project" ? <ProjectView project={item} /> : <ProductView product={item} />;
}

export default function PreviewPage(props: PageProps<"/preview/[kind]/[id]">) {
  return (
    <Suspense fallback={<div className="sky-noon h-80" aria-busy="true" />}>
      <Draft params={props.params} />
    </Suspense>
  );
}
