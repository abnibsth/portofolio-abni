import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { ProjectPreview } from "@/components/projects/ProjectPreview";
import { ProjectDetail } from "@/components/projects/project-detail";
import { ProjectViewTracker } from "@/components/projects/project-view-tracker";
import { getAdjacentProjects, getProjectBySlug, projects } from "@/data/projects";
import { buildMetadata, projectJsonLd } from "@/lib/metadata";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) return buildMetadata({ title: "Project not found" });

  return buildMetadata({
    title: project.title,
    description: project.summary,
    path: `/projects/${project.slug}`,
    ogImage: project.cover.src,
  });
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const { next } = getAdjacentProjects(project.slug);
  const nextLink = next && {
    slug: next.slug,
    title: next.title,
    summary: next.summary,
    id: { title: next.id.title, summary: next.id.summary },
  };
  const { cover, preview, ...detail } = project;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            projectJsonLd({
              title: project.title,
              description: project.summary,
              path: `/projects/${project.slug}`,
              year: project.year,
              stack: project.stack,
            }),
          ),
        }}
      />
      <ProjectViewTracker slug={project.slug} />
      <ProjectDetail
        project={detail}
        next={nextLink}
        hasFigmaShowcase={preview?.type === "figma" && preview.kind === "showcase"}
      >
        <ProjectPreview title={project.title} titleId={project.id.title} cover={cover} preview={preview} />
      </ProjectDetail>
    </>
  );
}
