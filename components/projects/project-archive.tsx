"use client";

import Link from "next/link";
import { useLanguage } from "@/components/language-provider";
import { ProjectCard } from "@/components/projects/project-card";
import { Container } from "@/components/ui/container";
import { ArrowLeft } from "@/components/ui/icons";
import { projectLabels } from "@/data/project-labels";
import type { ProjectCardData } from "@/types";

export function ProjectArchive({ projects }: { projects: ProjectCardData[] }) {
  const { lang } = useLanguage();
  const t = projectLabels[lang];

  return (
    <div className="py-14 sm:py-20">
      <Container>
        <Link
          href="/"
          className="link-underline text-ink-soft hover:text-ink mb-8 inline-flex items-center gap-1.5 text-sm font-medium transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {t.backHome}
        </Link>
        <header className="max-w-3xl">
          <span className="label">{t.archive}</span>
          <h1 className="mt-5 text-[clamp(2.5rem,7vw,5rem)] leading-[1.02]">{t.all}</h1>
          <p className="text-ink-soft mt-6 text-lg">
            {t.archiveIntro(projects.length)}
          </p>
        </header>
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} priority={index === 0} />
          ))}
        </div>
      </Container>
    </div>
  );
}
