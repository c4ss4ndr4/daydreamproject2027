import Link from "next/link";
import { RisingGrass } from "./rising-grass";

/** The last thing on every page: one call to action above the original grass and birds. */
export function GrassFooter() {
  return (
    <footer className="relative overflow-hidden border-t-2 border-ink pb-64">
      <div className="mx-auto flex max-w-content flex-wrap items-center justify-between gap-6 px-6 pt-12 sm:px-10">
        <p className="font-display text-h2">Have a project in mind?</p>
        <Link href="/studio#contact" className="btn btn-primary">
          Start a project
        </Link>
      </div>
      <p className="mx-auto mt-6 max-w-content px-6 text-small text-ink-muted sm:px-10">
        © Cassandra Marshall
      </p>
      <RisingGrass />
    </footer>
  );
}
