import type { Metadata } from "next";
import { SkyHeader } from "@/components/sky-header";
import { getPage } from "@/lib/content";

export const metadata: Metadata = {
  title: "Studio",
  description: "Daydream Project began in 2005 as Cassandra Marshall’s NYU thesis. It has been her studio ever since.",
};

export default async function StudioPage() {
  const page = await getPage("studio");
  return (
    <>
      <SkyHeader title="Studio" />
      <main id="main" className="mx-auto max-w-content px-6 py-16 sm:px-10">
        {page ? <div className="prose-dd" dangerouslySetInnerHTML={{ __html: page.html }} /> : null}

        <section id="contact" aria-labelledby="contact-h" className="mt-16 max-w-measure scroll-mt-8 border-t-2 border-ink pt-8">
          <h2 id="contact-h" className="text-h2">
            Start a project
          </h2>
          <p className="mt-4">
            Tell me about your project, your site or your idea. Email{" "}
            <a href="mailto:cassandra@daydreamproject.com">cassandra@daydreamproject.com</a>.
          </p>
        </section>
      </main>
    </>
  );
}
