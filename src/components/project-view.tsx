import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/content";
import { years } from "@/lib/site";
import { Blocks } from "./blocks";
import { ContextLabel } from "./context-label";
import { SkyHeader } from "./sky-header";

/**
 * A full case study. Empty fields are left out entirely, never shown as placeholders.
 *
 * Pages migrated from cassandr.amarshall.site already carry their own screenshot and a
 * "Project / Role / Tech Stack" column, so when the WordPress body has those, it is shown as
 * written and the facts box and featured image are not repeated above it.
 */
export function ProjectView({ project }: { project: Project }) {
  const bodyHtml = project.blocks.map((b) => b.html).join("");
  const bodyHasFacts = /<h[2-4][^>]*>\s*(Role|Tech Stack)\s*:?/i.test(bodyHtml);
  const bodyHasImage = /<img\b/i.test(bodyHtml);
  const when = years(project.yearStart, project.yearEnd);
  const role = [project.employer, project.role].filter(Boolean).join(", ");
  const facts: { label: string; value: React.ReactNode }[] = [];
  const showFacts = !bodyHasFacts;
  if (project.client) facts.push({ label: "Client", value: project.client });
  if (role) facts.push({ label: "Role", value: role });
  if (when) facts.push({ label: "Year", value: when });
  if (project.services.length) facts.push({ label: "Services", value: project.services.map((t) => t.name).join(", ") });
  if (project.technologies.length) facts.push({ label: "Built with", value: project.technologies.map((t) => t.name).join(", ") });
  if (project.credits.length) {
    facts.push({ label: "With", value: project.credits.map((c) => (c.role ? `${c.name} (${c.role})` : c.name)).join(", ") });
  }

  const liveLink =
    project.externalUrl && project.urlStatus === "live" ? project.externalUrl : project.archiveUrl ? project.archiveUrl : null;

  return (
    <>
      <SkyHeader
        title={project.title}
        intro={
          <div className="flex flex-wrap items-center gap-3">
            <ContextLabel context={project.context} />
            {project.summary ? <p className="w-full pt-2">{project.summary}</p> : null}
          </div>
        }
      />
      <main
        id="main"
        className={`mx-auto grid max-w-content gap-x-16 gap-y-12 px-6 py-16 sm:px-10 ${
          showFacts && facts.length ? "lg:grid-cols-[minmax(0,1fr)_20rem]" : ""
        }`}
      >
        <div className="min-w-0">
          {project.featuredImage && !bodyHasImage ? (
            <Image
              src={project.featuredImage.url}
              alt={project.featuredImage.alt}
              width={project.featuredImage.width}
              height={project.featuredImage.height}
              sizes="(min-width: 64rem) 48rem, 100vw"
              fetchPriority="high"
              loading="eager"
              className="mb-12 h-auto w-full rounded-sm"
            />
          ) : null}
          {project.blocks.length ? <Blocks blocks={project.blocks} /> : null}
          {project.results ? (
            <section aria-labelledby="results" className="mt-12 max-w-measure">
              <h2 id="results" className="text-h2">
                Results
              </h2>
              <p className="mt-4 whitespace-pre-line">{project.results}</p>
            </section>
          ) : null}
          {project.accessibility ? (
            <section aria-labelledby="a11y" className="mt-12 max-w-measure">
              <h2 id="a11y" className="text-h2">
                Accessibility
              </h2>
              <p className="mt-4 whitespace-pre-line">{project.accessibility}</p>
            </section>
          ) : null}
        </div>
        <aside aria-label="Project details" className="self-start border-t-2 border-ink pt-6">
          {showFacts && facts.length ? (
            <dl className="grid gap-5">
              {facts.map((f) => (
                <div key={f.label}>
                  <dt className="text-small text-ink-muted">{f.label}</dt>
                  <dd className="mt-1">{f.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
          {liveLink ? (
            <p className="mt-8">
              <a href={liveLink} rel="noopener">
                {project.urlStatus === "live" ? "Visit the live site" : "See the archived copy"}
              </a>
            </p>
          ) : null}
          <p className="mt-8">
            <Link href={project.tier === "archive" ? "/archive" : "/work"}>
              Back to {project.tier === "archive" ? "the archive" : "all work"}
            </Link>
          </p>
        </aside>
      </main>
    </>
  );
}
