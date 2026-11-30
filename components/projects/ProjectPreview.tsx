"use client";

import Image from "next/image";
import { useLanguage } from "@/components/language-provider";
import { projectLabels } from "@/data/project-labels";

import { InteractiveProjectPreview } from "@/components/projects/interactive-project-preview";
import type { Project } from "@/types";

function parsePreviewUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password ? url : null;
  } catch {
    return null;
  }
}

export function ProjectPreview({
  title,
  titleId,
  cover,
  preview,
}: Pick<Project, "title" | "cover" | "preview"> & { titleId: string }) {
  const { lang } = useLanguage();
  const t = projectLabels[lang].preview;
  const localizedTitle = lang === "id" ? titleId : title;
  const thumbnail = (
    <div className="absolute inset-0">
      <Image
        src={cover.src}
        alt={lang === "id" ? cover.altId : cover.alt}
        fill
        preload
        sizes="(min-width: 84rem) 78rem, 100vw"
        className="object-cover"
      />
    </div>
  );

  const screenshot = (
    <div className="bg-surface relative mt-14 aspect-[8/5] w-full overflow-hidden">
      {thumbnail}
    </div>
  );
  if (!preview || preview.type === "screenshot") return screenshot;

  if (preview.type === "figma") {
    // Use Figma's official prototype embed origin; no OAuth client is needed to display it.
    const link = parsePreviewUrl(preview.url);
    const fileKey = link?.pathname.match(/^\/proto\/([a-zA-Z0-9]+)(?:\/|$)/)?.[1];
    if (!link || !fileKey || !["www.figma.com", "figma.com"].includes(link.host)) {
      return screenshot;
    }

    link.searchParams.delete("t");
    const embed = new URL(`/proto/${fileKey}`, "https://embed.figma.com");
    embed.search = link.search;
    embed.searchParams.set("embed-host", "abni-portfolio");
    embed.searchParams.set("scaling", "contain");
    const isShowcase = preview.kind === "showcase";

    return (
      <InteractiveProjectPreview
        title={localizedTitle}
        label={isShowcase ? t.figmaShowcase : t.figma}
        launchLabel={isShowcase ? t.launchFigmaShowcase : t.launchFigma}
        source={{
          type: "iframe",
          src: embed.href,
          link: link.href,
          linkLabel: t.openFigma,
        }}
      >
        {thumbnail}
      </InteractiveProjectPreview>
    );
  }

  if (preview.type === "live-demo") {
    const url = parsePreviewUrl(preview.url);
    if (!url) return screenshot;

    return (
      <InteractiveProjectPreview
        title={localizedTitle}
        label={t.live}
        launchLabel={t.launchLive}
        source={{
          type: "iframe",
          src: url.href,
          link: url.href,
          linkLabel: t.openLive,
        }}
      >
        {thumbnail}
      </InteractiveProjectPreview>
    );
  }

  return (
    <InteractiveProjectPreview
      title={localizedTitle}
      label={t.video}
      launchLabel={t.launchVideo}
      source={{ ...preview, poster: cover.src }}
    >
      {thumbnail}
    </InteractiveProjectPreview>
  );
}
