import type { Metadata } from "next";
import { SkyHeader } from "@/components/sky-header";
import { WorkList } from "@/components/work-list";
import { getProjects } from "@/lib/content";

export const metadata: Metadata = {
  title: "Archive",
  description: "Early websites by Cassandra Marshall, from her first paid site in 2003.",
};

export default async function ArchivePage() {
  const projects = await getProjects(["archive"]);
  return (
    <>
      <SkyHeader
        title="Archive"
        intro={<p>Where it started: my first paid website in 2003, the NYU years, and the early Daydream Project clients.</p>}
      />
      <main id="main" className="mx-auto max-w-content px-6 py-16 sm:px-10">
        <WorkList projects={projects} />
      </main>
    </>
  );
}
