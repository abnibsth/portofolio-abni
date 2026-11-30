"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { useLanguage } from "@/components/language-provider";
import {
  CaseStudyBlock,
  DashList,
  Paragraphs,
} from "@/components/projects/case-study-block";
import {
  OrderWorkflowDiagram,
  RoleFeaturesList,
  SystemArchitectureDiagram,
} from "@/components/projects/project-case-visuals";
import { Container } from "@/components/ui/container";
import { ArrowLeft, ArrowRight, ArrowUpRight, GitHubMark } from "@/components/ui/icons";
import { TagList } from "@/components/ui/tag";
import { TrackedLink } from "@/components/ui/tracked-link";
import { projectLabels } from "@/data/project-labels";
import type { Project, ProjectCopy } from "@/types";

type NextProject = Pick<Project, "slug" | "title" | "summary"> & {
  id: Pick<ProjectCopy, "title" | "summary">;
};

const caseStudySections = [
  "context",
  "problem",
  "solution",
  "contribution",
] as const;

const caseStudyTopics = ["technicalDecisions", "challenges"] as const;

export function ProjectDetail({
  project,
  next,
  hasFigmaShowcase = false,
  children,
}: {
  project: Omit<Project, "preview" | "cover">;
  next?: NextProject;
  hasFigmaShowcase?: boolean;
  children: ReactNode;
}) {
  const { lang } = useLanguage();
  const t = projectLabels[lang];
  const copy = lang === "id" ? project.id : project;
  const nextCopy = lang === "id" ? next?.id : next;

  const metaRows: Array<[string, string]> = [
    [t.role, copy.role],
    [t.timeline, copy.timeline],
    [t.status, t.statusValues[project.status]],
    ...(hasFigmaShowcase ? [[t.showcase, t.showcaseAvailable] as [string, string]] : []),
  ];

  const blocks: Array<{ key: string; title: string; content: ReactNode }> = [
    ...caseStudySections.map((field) => ({
      key: field,
      title: t[field],
      content: <Paragraphs items={copy[field]} />,
    })),
    ...(copy.roleFeatures && copy.roleFeatures.length > 0
      ? [
          {
            key: "roleFeatures",
            title: t.keyFeatures,
            content: <RoleFeaturesList groups={copy.roleFeatures} />,
          },
        ]
      : []),
    ...(copy.architecture
      ? [
          {
            key: "architecture",
            title: t.systemArchitecture,
            content: (
              <SystemArchitectureDiagram
                architecture={copy.architecture}
                labels={{
                  ...t.layers,
                  communicationNote: t.communicationNote,
                }}
                title={`${copy.title} — ${t.systemArchitecture}`}
              />
            ),
          },
        ]
      : []),
    ...(copy.workflow
      ? [
          {
            key: "workflow",
            title: copy.workflow.sectionTitle ?? t.orderWorkflow,
            content: <OrderWorkflowDiagram workflow={copy.workflow} />,
          },
        ]
      : []),
    ...(copy.results.length > 0
      ? [
          {
            key: "results",
            title: t.results,
            content: <DashList items={copy.results} />,
          },
        ]
      : []),
    ...caseStudyTopics.flatMap((field) =>
      copy[field].length > 0
        ? [
            {
              key: field,
              title: t[field],
              content: (
                <div className="space-y-9">
                  {copy[field].map((topic) => (
                    <div key={topic.heading}>
                      <h3 className="font-mono text-sm">{topic.heading}</h3>
                      <div className="mt-3">
                        <Paragraphs items={topic.body} />
                      </div>
                    </div>
                  ))}
                </div>
              ),
            },
          ]
        : [],
    ),
    ...(project.gallery.length > 0
      ? [
          {
            key: "gallery",
            title: t.gallery,
            content: (
              <div className="space-y-10">
                {project.gallery.map((image) => {
                  const caption = lang === "id" ? image.captionId : image.caption;
                  return (
                    <figure key={image.src}>
                      <div className="bg-surface overflow-hidden">
                        <Image
                          src={image.src}
                          alt={lang === "id" ? image.altId : image.alt}
                          width={image.width}
                          height={image.height}
                          sizes="(min-width: 1024px) 55vw, 100vw"
                          className="h-auto w-full"
                        />
                      </div>
                      {caption ? (
                        <figcaption className="text-ink-faint mt-3 font-mono text-xs">
                          {caption}
                        </figcaption>
                      ) : null}
                    </figure>
                  );
                })}
              </div>
            ),
          },
        ]
      : []),
  ];

  return (
    <>
      <article className="py-12 sm:py-16">
        <Container>
          <div className="flex flex-wrap items-center gap-3 text-sm font-medium">
            <Link
              href="/"
              className="link-underline text-ink-soft hover:text-ink inline-flex items-center gap-1.5 transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              {t.home}
            </Link>
            <span className="text-ink-faint font-mono text-xs" aria-hidden="true">
              /
            </span>
            <Link
              href="/projects"
              className="link-underline text-ink-soft hover:text-ink inline-flex items-center gap-1.5 transition-colors"
            >
              {t.all}
            </Link>
          </div>

          <header className="mt-10 grid gap-y-8 lg:grid-cols-12 lg:gap-x-12">
            <div className="min-w-0 lg:col-span-8">
              <span className="label">
                {copy.type} · {project.year}
              </span>
              <h1 className="mt-5 text-[clamp(2.25rem,6vw,4.5rem)] leading-[1.02]">
                {copy.title}
              </h1>
              <p className="text-ink-soft mt-6 max-w-2xl text-lg sm:text-xl">
                {copy.summary}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                {project.demoUrl ? (
                  <TrackedLink
                    href={project.demoUrl}
                    event="click_project_demo"
                    eventProperties={{ project: project.slug }}
                    external
                    className="link-underline inline-flex items-center gap-1.5 text-sm font-medium"
                  >
                    {t.preview.live}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                    <span className="sr-only">{t.opensNewTab}</span>
                  </TrackedLink>
                ) : null}
                {project.repoUrl ? (
                  <TrackedLink
                    href={project.repoUrl}
                    event="click_github_repository"
                    eventProperties={{ project: project.slug }}
                    external
                    className="link-underline text-ink-soft hover:text-ink inline-flex items-center gap-1.5 text-sm transition-colors"
                  >
                    <GitHubMark className="h-3.5 w-3.5" />
                    {t.repository}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                    <span className="sr-only">{t.opensNewTab}</span>
                  </TrackedLink>
                ) : null}
              </div>
            </div>

            <dl className="divide-rule border-rule min-w-0 divide-y border-t lg:col-span-4 lg:border-t-0">
              {metaRows.map(([label, value]) => (
                <div key={label} className="grid grid-cols-[7rem_1fr] gap-4 py-3.5">
                  <dt className="label">{label}</dt>
                  <dd className="text-ink-soft text-sm">{value}</dd>
                </div>
              ))}
              <div className="grid grid-cols-[7rem_1fr] gap-4 py-3.5">
                <dt className="label">{t.stack}</dt>
                <dd>
                  <TagList items={project.stack} label={t.technologyStack} />
                </dd>
              </div>
            </dl>
          </header>

          {children}

          <div className="mt-16">
            {blocks.map((block, idx) => (
              <CaseStudyBlock
                key={block.key}
                index={String(idx + 1).padStart(2, "0")}
                title={block.title}
              >
                {block.content}
              </CaseStudyBlock>
            ))}
          </div>
        </Container>
      </article>

      {next && nextCopy && next.slug !== project.slug ? (
        <nav aria-label={t.nextNav} className="border-rule bg-ink text-paper border-t">
          <Container>
            <Link href={`/projects/${next.slug}`} className="group block py-16">
              <span className="text-paper/60 font-mono text-[0.6875rem] tracking-[0.16em] uppercase">
                {t.next}
              </span>
              <span className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
                <span className="font-display text-4xl sm:text-5xl lg:text-6xl">
                  {nextCopy.title}
                </span>
                <ArrowRight className="h-6 w-6 transition-transform duration-300 group-hover:translate-x-2" />
              </span>
              <span className="text-paper/70 mt-4 block max-w-xl">
                {nextCopy.summary}
              </span>
            </Link>
          </Container>
        </nav>
      ) : null}
    </>
  );
}
