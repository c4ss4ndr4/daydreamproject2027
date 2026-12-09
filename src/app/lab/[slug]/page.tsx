import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProductView } from "@/components/product-view";
import { getProduct, getProducts } from "@/lib/content";

/** Cache Components needs at least one entry, so "_" (not found) stands in until the Lab has products. */
export async function generateStaticParams() {
  const products = await getProducts();
  return products.length ? products.map((p) => ({ slug: p.slug })) : [{ slug: "_" }];
}

export async function generateMetadata({ params }: PageProps<"/lab/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) return {};
  return {
    title: product.seo.title ?? product.title,
    description: product.seo.description ?? product.summary ?? undefined,
    alternates: { canonical: `/lab/${slug}` },
  };
}

async function Product({ params }: Pick<PageProps<"/lab/[slug]">, "params">) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();
  return <ProductView product={product} />;
}

export default function ProductPage(props: PageProps<"/lab/[slug]">) {
  return (
    <Suspense fallback={<div className="sky-noon h-80" aria-busy="true" />}>
      <Product params={props.params} />
    </Suspense>
  );
}
