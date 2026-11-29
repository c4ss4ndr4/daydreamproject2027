import type { Metadata } from "next";
import { LabCard } from "@/components/lab-card";
import { SkyHeader } from "@/components/sky-header";
import { getProducts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Lab",
  description: "Tools Cassandra Marshall is building, starting with an app for in-store demo teams.",
};

export default async function LabPage() {
  const products = await getProducts();
  return (
    <>
      <SkyHeader title="Lab" intro={<p>Tools I’m building for myself first, then for anyone who needs them.</p>} />
      <main id="main" className="on-ink bg-ink">
        <div className="mx-auto grid max-w-content gap-6 px-6 py-16 sm:px-10">
          {products.length ? (
            products.map((product) => <LabCard key={product.slug} product={product} headingLevel={2} />)
          ) : (
            <p className="text-page">Nothing to show yet.</p>
          )}
        </div>
      </main>
    </>
  );
}
