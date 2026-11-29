"use client";

import Image from "next/image";
import { useLanguage } from "@/components/language-provider";
import type { GitHubData } from "@/types";

import { RepoCard } from "@/components/github/repo-card";
import { buttonStyles } from "@/components/ui/button";
import { ArrowUpRight, GitHubMark } from "@/components/ui/icons";
import { Section } from "@/components/ui/section";
import { TrackedLink } from "@/components/ui/tracked-link";
import { site } from "@/data/site";
import { compactNumber, formatMonthYear } from "@/lib/utils";

type ContributionData = {
  svg: string | null;
  totalContributions: number;
};

export function GitHubSection({ data, chartData }: { data: GitHubData; chartData: ContributionData }) {
  const { lang, t } = useLanguage();
  const { profile, featured, recent, source } = data;

  const profileUrl = profile.url;
  const displayName = profile.name ?? profile.login;
  const hasStats = profile.publicRepos > 0 || profile.followers > 0;

  return (
    <Section
      id="github"
      index="06"
      label={t.github.label}
      title={t.github.heading}
      intro={source === "live" ? t.github.introLive : t.github.introStatic}
    >
      {/* --- Ringkasan profil --- */}
      <div className="reveal border-rule flex flex-col gap-6 border-t pt-6 sm:flex-row sm:items-center">
        {profile.avatarUrl ? (
          <Image
            src={profile.avatarUrl}
            alt={t.github.avatarAlt(displayName)}
            width={64}
            height={64}
            className="bg-surface h-16 w-16 rounded-full object-cover"
          />
        ) : (
          <div
            aria-hidden="true"
            className="bg-ink font-display text-paper flex h-16 w-16 shrink-0 items-center justify-center rounded-full text-2xl"
          >
            {displayName.charAt(0).toUpperCase()}
          </div>
        )}

        <div className="flex-1">
          <p className="font-mono text-sm">@{profile.login}</p>
          {profile.bio ? (
            <p className="text-ink-soft mt-1.5 max-w-xl text-sm">{profile.bio}</p>
          ) : null}
        </div>

        <TrackedLink
          href={profileUrl}
          event="click_github_profile"
          external
          className={buttonStyles("secondary", "h-11 w-full shrink-0 px-5 text-xs sm:w-auto")}
        >
          <GitHubMark />
          {t.github.openProfile}
          <ArrowUpRight className="h-3.5 w-3.5" />
        </TrackedLink>
      </div>

      {/* --- Statistik profil --- */}
      {hasStats ? (
        <dl className="reveal mt-8 grid grid-cols-2 gap-6 sm:flex sm:flex-wrap sm:gap-10">
          <div>
            <dt className="label">{t.github.publicRepos}</dt>
            <dd className="font-display mt-1 text-2xl sm:text-3xl tabular-nums">
              {compactNumber(profile.publicRepos)}
            </dd>
          </div>
          <div>
            <dt className="label">{t.github.followers}</dt>
            <dd className="font-display mt-1 text-2xl sm:text-3xl tabular-nums">
              {compactNumber(profile.followers)}
            </dd>
          </div>
          <div>
            <dt className="label">{t.github.following}</dt>
            <dd className="font-display mt-1 text-2xl sm:text-3xl tabular-nums">
              {compactNumber(profile.following)}
            </dd>
          </div>
        </dl>
      ) : null}

      {/* --- GitHub Activity Heatmap Tema Terang / Paper --- */}
      <div className="reveal mt-10">
        <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight mb-4 text-ink">
          {t.github.heading}
        </h3>

        <div className="rounded-2xl border border-rule-strong/40 bg-surface p-4 sm:p-7 shadow-sm">
          <div className="github-arcade relative">
            {/* Overlay dekoratif Snake arcade */}
            <div className="github-arcade__overlay" aria-hidden="true">
              <div className="github-arcade__snake-head">
                <div className="github-arcade__snake-eyes">
                  <span className="github-arcade__snake-eye" />
                  <span className="github-arcade__snake-eye" />
                </div>
              </div>

              <div className="github-arcade__snake-body github-arcade__snake-body--1" />
              <div className="github-arcade__snake-body github-arcade__snake-body--2" />
              <div className="github-arcade__snake-body github-arcade__snake-body--3" />
              <div className="github-arcade__snake-body github-arcade__snake-body--4" />
              <div className="github-arcade__snake-body github-arcade__snake-body--5" />
              <div className="github-arcade__snake-body github-arcade__snake-body--6" />

              <span className="github-arcade__snake-food github-arcade__snake-food--1" />
              <span className="github-arcade__snake-food github-arcade__snake-food--2" />
              <span className="github-arcade__snake-food github-arcade__snake-food--3" />
              <span className="github-arcade__snake-food github-arcade__snake-food--4" />
            </div>

            {chartData.svg ? (
              <div
                className="w-full overflow-x-auto pb-2 [&_svg]:min-w-[650px] [&_svg]:w-full [&_svg]:h-auto scrollbar-thin"
                dangerouslySetInnerHTML={{ __html: chartData.svg }}
              />
            ) : (
              <Image
                src={`https://ghchart.rshah.org/216e39/${site.githubUsername}`}
                alt={t.github.chartAlt(site.githubUsername)}
                width={860}
                height={128}
                className="w-full h-auto"
                unoptimized
              />
            )}
          </div>

          <p className="mt-5 font-mono text-xs sm:text-sm text-ink-soft break-words">
            {chartData.totalContributions > 0
              ? t.github.contributionCount(chartData.totalContributions)
              : t.github.contributionSummary(site.githubUsername)}
          </p>
        </div>
      </div>

      {/* --- Repository unggulan --- */}
      {featured.length > 0 ? (
        <div className="mt-14">
          <h3 className="label">{t.github.featured}</h3>
          <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((repository) => (
              <RepoCard key={repository.name} repository={repository} />
            ))}
          </div>
        </div>
      ) : null}

      {/* --- Repository yang baru diperbarui --- */}
      {recent.length > 0 ? (
        <div className="reveal mt-14">
          <h3 className="label">{t.github.recent}</h3>
          <ul className="divide-rule border-rule mt-4 divide-y border-t">
            {recent.map((repository) => (
              <li key={repository.name}>
                <TrackedLink
                  href={repository.url}
                  event="click_github_repository"
                  eventProperties={{ repository: repository.name }}
                  external
                  className="group hover:bg-surface/60 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4 transition-colors"
                >
                  <span className="flex items-center gap-2 font-mono text-sm">
                    {repository.name}
                    <ArrowUpRight className="text-ink-faint group-hover:text-ink h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    <span className="sr-only">{t.ui.opensNewTab}</span>
                  </span>
                  <span className="text-ink-faint font-mono text-[0.6875rem]">
                    {repository.language ? `${repository.language} · ` : ""}
                    {formatMonthYear(repository.updatedAt, lang)}
                  </span>
                </TrackedLink>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <p className="border-rule text-ink-faint mt-10 border-t pt-6 font-mono text-xs">
        {t.github.notice}
        <TrackedLink
          href={profileUrl}
          event="click_github_profile"
          external
          className="link-underline text-ink-soft hover:text-ink transition-colors"
        >
          github.com/{site.githubUsername}
        </TrackedLink>
        .
      </p>
    </Section>
  );
}
