import Link from "next/link";
import type { ProjectSummary } from "@/lib/content";
import { years } from "@/lib/site";
import { ContextLabel } from "./context-label";

/** Projects as a list: year, title, who it was for, and the role. */
export function WorkList({ projects }: { projects: ProjectSummary[] }) {
  if (projects.length === 0) {
    return <p className="text-ink-muted">Projects will appear here once they’re published.</p>;
  }
  return (
    <ol className="border-t-2 border-ink" role="list">
      {projects.map((project) => {
        const role = [project.employer, project.role].filter(Boolean).join(", ");
        return (
          <li key={project.slug} className="flex flex-wrap items-baseline gap-x-6 gap-y-2 border-b border-rule py-5">
            <span className="w-24 shrink-0 text-ink-muted">{years(project.yearStart, project.yearEnd)}</span>
            <Link
              href={`/work/${project.slug}`}
              className="min-w-0 flex-[1_1_20rem] font-display text-h3 text-ink [text-wrap:balance]"
            >
              {project.title}
            </Link>
            <ContextLabel context={project.context} />
            {/* Always rendered, even when empty, so every context label lines up in the same column. */}
            <span className="flex-[0_1_16rem] text-[1rem] text-ink-muted">{role}</span>
          </li>
        );
      })}
    </ol>
  );
}
