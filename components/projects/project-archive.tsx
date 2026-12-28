"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

import { useLanguage } from "@/components/language-provider";
import { ProjectCard } from "@/components/projects/project-card";
import { Container } from "@/components/ui/container";
import { ArrowLeft } from "@/components/ui/icons";
import { projectLabels } from "@/data/project-labels";
import { cn } from "@/lib/utils";
import type { ProjectCardData, ProjectCategory } from "@/types";

type Filter = ProjectCategory | "all";

export function ProjectArchive({ projects }: { projects: ProjectCardData[] }) {
  const { lang } = useLanguage();
  const t = projectLabels[lang];
  const [filter, setFilter] = useState<Filter>("all");

  /**
   * Hanya kategori yang benar-benar terpakai yang dijadikan tombol — kategori
   * kosong hanya memancing klik yang berujung daftar kosong. Urutannya
   * mengikuti urutan project supaya tidak berubah-ubah antar render.
   */
  const filters = useMemo(() => {
    const used: ProjectCategory[] = [];
    for (const project of projects) {
      if (!used.includes(project.category)) used.push(project.category);
    }
    return [
      { key: "all" as const, label: t.filterAll, count: projects.length },
      ...used.map((key) => ({
        key,
        label: t.categoryValues[key],
        count: projects.filter((p) => p.category === key).length,
      })),
    ];
  }, [projects, t]);

  const visible = useMemo(
    () => (filter === "all" ? projects : projects.filter((p) => p.category === filter)),
    [projects, filter],
  );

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
          <p className="text-ink-soft mt-6 text-lg">{t.archiveIntro(projects.length)}</p>
        </header>

        {/* Filter kategori. Hanya tampil kalau ada lebih dari satu kategori —
            satu tombol "Semua" sendirian cuma menambah UI tanpa fungsi. */}
        {filters.length > 2 ? (
          <div
            role="group"
            aria-label={t.filterLabel}
            className="border-rule mt-10 flex flex-wrap gap-2 border-t pt-6"
          >
            {filters.map((item) => {
              const active = filter === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setFilter(item.key)}
                  aria-pressed={active}
                  className={cn(
                    "inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 font-mono text-xs tracking-wider uppercase transition-colors duration-200",
                    active
                      ? "border-ink bg-ink text-paper"
                      : "border-rule-strong text-ink-soft hover:border-ink hover:text-ink",
                  )}
                >
                  {item.label}
                  <span className={cn("tabular-nums", active ? "text-paper/60" : "text-ink-faint")}>
                    {item.count}
                  </span>
                </button>
              );
            })}
          </div>
        ) : null}

        {visible.length > 0 ? (
          // `key` pada grid memasang ulang kartunya setiap filter berubah,
          // sehingga animasi reveal berjalan lagi untuk hasil yang baru.
          <div
            key={filter}
            className="mt-10 grid grid-cols-1 gap-6 perspective-[1400px] md:grid-cols-2 lg:gap-8"
          >
            {/* ProjectCard sudah membawa kelas `.reveal` sendiri, jadi tidak
                dibungkus lagi — selain ganda, gaya kartunya harus persis sama
                dengan yang di homepage. */}
            {visible.map((project, index) => (
              <ProjectCard key={project.slug} project={project} priority={index === 0} />
            ))}
          </div>
        ) : (
          <p className="text-ink-soft border-rule mt-10 border-t pt-10">{t.noMatch}</p>
        )}
      </Container>
    </div>
  );
}
