import Link from "next/link";
import { LabCard } from "@/components/lab-card";
import { SkyHeader } from "@/components/sky-header";
import { WorkList } from "@/components/work-list";
import { getProducts, getProjects } from "@/lib/content";

export default async function Home() {
  const [featured, products] = await Promise.all([getProjects(["featured"]), getProducts()]);

  return (
    <>
      <SkyHeader
        size="home"
        title="Make the world — and the world wide web — cleaner, more beautiful, and easier to use."
        intro={
          <p>
            Daydream Project is the studio of Cassandra Marshall. I’ve been designing and building websites since 2000,
            and now I make AI tools too.
          </p>
        }
      />

      <main id="main">
        <section aria-labelledby="work-h" className="mx-auto max-w-content px-6 py-24 sm:px-10">
          <div className="mb-10 max-w-[35rem]">
            <h2 id="work-h" className="text-h1">
              Work
            </h2>
            <p className="mt-3">Twenty-five years of websites, each one labeled with who it was for and where I was working when I built it.</p>
          </div>
          <WorkList projects={featured} />
          <p className="mt-7">
            <Link href="/work">See all the work</Link>, or browse <Link href="/archive">the archive back to 2003</Link>.
          </p>
        </section>

        {products.length ? (
          <section aria-labelledby="lab-h" className="on-ink bg-ink text-page">
            <div className="mx-auto flex max-w-content flex-wrap items-start gap-12 px-6 py-24 sm:px-10">
              <div className="flex-[1_1_18rem]">
                <h2 id="lab-h" className="text-h1">
                  Lab
                </h2>
                <p className="mt-4 text-lavender">Tools I’m building for myself first, then for anyone who needs them.</p>
              </div>
              <div className="grid flex-[2_1_30rem] gap-6">
                {products.map((product) => (
                  <LabCard key={product.slug} product={product} />
                ))}
              </div>
            </div>
          </section>
        ) : null}

        <section aria-labelledby="studio-h" className="mx-auto flex max-w-content flex-wrap gap-12 px-6 py-24 sm:px-10">
          <h2 id="studio-h" className="flex-[1_1_16rem] text-h1">
            Studio
          </h2>
          <div className="flex-[2_1_30rem] max-w-measure">
            <p>
              Daydream Project began in 2005 as my master’s thesis at NYU’s Interactive Telecommunications Program, about how
              people would make and share their own media. It has been my studio ever since.
            </p>
            <p className="mt-5">
              <Link href="/studio">More about the studio</Link>
            </p>
          </div>
        </section>
      </main>
    </>
  );
}
