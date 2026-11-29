import Link from "next/link";
import type { ProductSummary } from "@/lib/content";
import { StageLabel } from "./context-label";

/** A Lab product on the dark band: stage, name, summary and at most one call to action. */
export function LabCard({
  product,
  linkToPage = true,
  headingLevel = 3,
}: {
  product: ProductSummary;
  linkToPage?: boolean;
  headingLevel?: 2 | 3;
}) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <article className="rounded-card bg-surface p-8 text-ink sm:p-10">
      <StageLabel stage={product.stage} />
      <Heading className="mt-4 text-h2">
        {linkToPage ? (
          <Link href={`/lab/${product.slug}`} className="text-ink">
            {product.title}
          </Link>
        ) : (
          product.title
        )}
      </Heading>
      {product.summary ? <p className="mt-3 max-w-measure">{product.summary}</p> : null}
      {product.cta ? (
        <a href={product.cta.url} className="btn btn-secondary mt-6">
          {product.cta.label}
        </a>
      ) : null}
    </article>
  );
}
