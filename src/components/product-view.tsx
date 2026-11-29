import Link from "next/link";
import type { Product } from "@/lib/content";
import { Blocks } from "./blocks";
import { StageLabel } from "./context-label";
import { SkyHeader } from "./sky-header";

export function ProductView({ product }: { product: Product }) {
  return (
    <>
      <SkyHeader
        title={product.title}
        intro={
          <div className="flex flex-wrap items-center gap-3">
            <StageLabel stage={product.stage} />
            {product.tagline || product.summary ? <p className="w-full pt-2">{product.tagline ?? product.summary}</p> : null}
          </div>
        }
      />
      <main id="main" className="mx-auto max-w-content px-6 py-16 sm:px-10">
        {product.blocks.length ? <Blocks blocks={product.blocks} /> : product.summary ? <p className="max-w-measure">{product.summary}</p> : null}
        {product.audience ? (
          <p className="mt-8 max-w-measure">
            <strong>Who it’s for:</strong> {product.audience}
          </p>
        ) : null}
        <div className="mt-10 flex flex-wrap gap-4">
          {product.cta ? (
            <a href={product.cta.url} className="btn btn-primary">
              {product.cta.label}
            </a>
          ) : null}
          <Link href="/lab" className="self-center">
            Back to the Lab
          </Link>
        </div>
      </main>
    </>
  );
}
