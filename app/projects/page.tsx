import type { Metadata } from "next";

import { ProjectArchive } from "@/components/projects/project-archive";
import { projects, toProjectCardData } from "@/data/projects";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "All Projects",
  description:
    "Complete list of web applications and projects featuring technical case studies, decisions, and production metrics.",
  path: "/projects",
});

export default function ProjectsPage() {
  return <ProjectArchive projects={projects.map(toProjectCardData)} />;
}
