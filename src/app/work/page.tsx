import type { Metadata } from "next";
import Link from "next/link";
import { SkyHeader } from "@/components/sky-header";
import { WorkList } from "@/components/work-list";
import { getProjects } from "@/lib/content";

export const metadata: Metadata = {
  title: "Work",
  description: "Websites by Cassandra Marshall, each labeled with who it was for and where she was working.",
};

export default async function WorkPage() {
  const projects = await getProjects(["featured", "standard"]);
  return (
    <>
      <SkyHeader
        title="Work"
        intro={<p>Each project says who it was for: a Daydream client, an agency, an in-house team or family.</p>}
      />
      <main id="main" className="mx-auto max-w-content px-6 py-16 sm:px-10">
        <WorkList projects={projects} />
        <p className="mt-7">
          Older work, from 2003 to 2012, is in <Link href="/archive">the archive</Link>.
        </p>
      </main>
    </>
  );
}
