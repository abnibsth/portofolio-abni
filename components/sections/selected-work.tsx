"use client";

import { useLanguage } from "@/components/language-provider";
import { ProjectCard } from "@/components/projects/project-card";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { ArrowRight } from "@/components/ui/icons";
import type { ProjectCardData } from "@/types";

export function SelectedWork({ featuredProjects, projectCount }: {
  featuredProjects: ProjectCardData[];
  projectCount: number;
}) {
  const { t } = useLanguage();

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="border-rule border-t py-20 sm:py-28"
    >
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="reveal">
            <div className="flex items-baseline gap-4">
              <span aria-hidden="true" className="text-ink-faint font-mono text-xs">
                01
              </span>
              <span className="label">{t.selectedWork.label}</span>
            </div>
            <h2
              id="work-heading"
              className="mt-5 max-w-2xl text-4xl sm:text-5xl lg:text-6xl"
            >
              {t.selectedWork.heading}
            </h2>
          </div>

          <p className="text-ink-soft max-w-sm">
            {t.selectedWork.intro}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 perspective-[1400px] md:grid-cols-2 lg:gap-8">
          {featuredProjects.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              priority={index === 0}
            />
          ))}
        </div>

        {/* Selalu tampil. Sebelumnya tombol ini disembunyikan ketika tidak ada
            project tersembunyi — karena keempat project ditandai `featured`,
            syarat itu tidak pernah terpenuhi dan tombolnya tidak pernah muncul
            sama sekali. Halaman arsip tetap berguna meski jumlahnya sama,
            karena di sana ada filter kategori. */}
        <div className="border-rule mt-6 border-t pt-10">
          <ButtonLink href="/projects" variant="secondary">
            {t.selectedWork.viewAll} ({projectCount})
            <ArrowRight />
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
