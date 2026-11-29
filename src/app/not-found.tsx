import Link from "next/link";
import { SkyHeader } from "@/components/sky-header";

export default function NotFound() {
  return (
    <>
      <SkyHeader title="Nothing up here but sky." intro={<p>That page doesn’t exist, or it has moved.</p>} />
      <main id="main" className="mx-auto max-w-content px-6 py-16 sm:px-10">
        <p>
          Try <Link href="/work">the work</Link>, <Link href="/archive">the archive</Link> or <Link href="/">the home page</Link>.
        </p>
      </main>
    </>
  );
}
