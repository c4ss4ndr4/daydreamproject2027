import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProjectView } from "@/components/project-view";
import { getProject, getProjects } from "@/lib/content";

export async function generateStaticParams() {
  const projects = await getProjects(["featured", "standard", "archive"]);
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) return {};
  return {
    title: project.seo.title ?? project.title,
    description: project.seo.description ?? project.summary ?? undefined,
    alternates: { canonical: `/work/${slug}` },
    openGraph: project.featuredImage ? { images: [{ url: project.featuredImage.url, alt: project.featuredImage.alt }] } : undefined,
  };
}

async function Project({ params }: Pick<PageProps<"/work/[slug]">, "params">) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) notFound();
  return <ProjectView project={project} />;
}

export default function ProjectPage(props: PageProps<"/work/[slug]">) {
  return (
    <Suspense fallback={<div className="sky-noon h-80" aria-busy="true" />}>
      <Project params={props.params} />
    </Suspense>
  );
}
