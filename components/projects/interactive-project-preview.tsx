"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";

import { useLanguage } from "@/components/language-provider";
import { projectLabels } from "@/data/project-labels";
import { buttonStyles } from "@/components/ui/button";
import { ArrowUpRight } from "@/components/ui/icons";

type PreviewSource =
  | { type: "iframe"; src: string; link: string; linkLabel: string }
  | {
      type: "video";
      src: string;
      poster: string;
      captions?: { src: string; lang: string; label: string };
    };

type Phase = "idle" | "loading" | "ready" | "error" | "timeout";
const loadTimeout = 15_000;

export function InteractiveProjectPreview({
  title,
  label,
  launchLabel,
  source,
  children,
}: {
  title: string;
  label: string;
  launchLabel: string;
  source: PreviewSource;
  children: ReactNode;
}) {
  const { lang } = useLanguage();
  const t = projectLabels[lang].preview;
  const headingId = useId();
  const player = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const launchButton = useRef<HTMLButtonElement>(null);
  const restoreFocus = useRef(false);
  const [phase, setPhase] = useState<Phase>("idle");
  const [fullscreen, setFullscreen] = useState(false);
  const [fullscreenError, setFullscreenError] = useState(false);
  const active = phase === "loading" || phase === "ready";

  useEffect(() => {
    const syncFullscreen = () =>
      setFullscreen(document.fullscreenElement === player.current);
    document.addEventListener("fullscreenchange", syncFullscreen);
    return () => document.removeEventListener("fullscreenchange", syncFullscreen);
  }, []);

  useEffect(() => {
    if (active) {
      closeButton.current?.focus();
    } else if (restoreFocus.current) {
      launchButton.current?.focus({ preventScroll: true });
      restoreFocus.current = false;
    }
  }, [active]);

  function exitFullscreen() {
    if (document.fullscreenElement === player.current) {
      void document.exitFullscreen().catch(() => {});
    }
  }

  useEffect(() => {
    if (phase !== "loading") return;
    const timer = window.setTimeout(() => {
      // Don't steal focus from visitors who've moved on while the frame loads.
      restoreFocus.current = player.current?.contains(document.activeElement) ?? false;
      exitFullscreen();
      setPhase("timeout");
    }, loadTimeout);
    return () => window.clearTimeout(timer);
  }, [phase]);

  function closePreview() {
    restoreFocus.current = true;
    exitFullscreen();
    setPhase("idle");
  }

  function handleLoad() {
    setPhase((current) => (current === "loading" ? "ready" : current));
  }

  function handleError() {
    restoreFocus.current = player.current?.contains(document.activeElement) ?? false;
    exitFullscreen();
    setPhase("error");
  }

  async function toggleFullscreen() {
    setFullscreenError(false);
    try {
      if (fullscreen) await document.exitFullscreen();
      else await player.current?.requestFullscreen();
    } catch {
      setFullscreenError(true);
    }
  }

  return (
    <section aria-labelledby={headingId} className="mt-14">
      <div
        ref={player}
        className="group bg-surface border-rule fullscreen:h-dvh fullscreen:w-screen flex min-w-0 flex-col overflow-hidden border"
      >
        <div className="border-rule flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b px-4 py-3 sm:px-5">
          <h2 id={headingId} className="label">
            {label}
          </h2>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            {active ? (
              <>
                <button
                  ref={closeButton}
                  type="button"
                  onClick={closePreview}
                  className={buttonStyles("secondary", "h-10 px-4")}
                >
                  {t.close}
                </button>
                {typeof document !== "undefined" && document.fullscreenEnabled ? (
                  <button
                    type="button"
                    onClick={toggleFullscreen}
                    className="link-underline text-ink-soft hover:text-ink py-2 text-sm"
                  >
                    {fullscreen ? t.exitFullscreen : t.fullscreen}
                  </button>
                ) : null}
              </>
            ) : (
              <button
                ref={launchButton}
                type="button"
                onClick={() => {
                  setFullscreenError(false);
                  setPhase("loading");
                }}
                className={buttonStyles("primary", "h-11 px-4")}
              >
                {launchLabel}
              </button>
            )}
            {source.type === "iframe" ? (
              <a
                href={source.link}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline text-ink-soft hover:text-ink inline-flex items-center gap-1.5 py-2 text-sm"
              >
                {source.linkLabel}
                <ArrowUpRight className="size-3.5" />
              </a>
            ) : null}
          </div>
        </div>

        <div
          role="status"
          className="text-ink-soft px-4 py-2 text-sm empty:hidden sm:px-5"
        >
          {phase === "loading" ? t.loading : null}
          {phase === "timeout" ? t.timeout : null}
          {phase === "error" ? t.error : null}
          {active && fullscreenError ? t.fullscreenError : null}
        </div>
        {active && source.type === "iframe" ? (
          <p className="text-ink-soft px-4 py-2 text-xs sm:px-5">{t.accessHint}</p>
        ) : null}

        <div
          className={
            active
              ? "group-fullscreen:aspect-auto group-fullscreen:min-h-0 group-fullscreen:flex-1 relative aspect-[8/5] min-h-80 w-full"
              : "relative aspect-[8/5] w-full"
          }
        >
          <div hidden={phase === "ready"} className="absolute inset-0">
            {children}
          </div>
          {active ? (
            source.type === "iframe" ? (
              <iframe
                title={`${title} — ${label}`}
                src={source.src}
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
                onLoad={handleLoad}
                onError={handleError}
                className="absolute inset-0 size-full border-0 opacity-0 data-[ready=true]:opacity-100"
                data-ready={phase === "ready"}
                tabIndex={phase === "loading" ? -1 : undefined}
                aria-hidden={phase === "loading"}
              />
            ) : (
              <video
                aria-label={`${title} — ${label}`}
                src={source.src}
                poster={source.poster}
                controls
                playsInline
                preload="metadata"
                onLoadedMetadata={handleLoad}
                onError={handleError}
                className="absolute inset-0 size-full"
              >
                {source.captions ? (
                  <track
                    kind="captions"
                    src={source.captions.src}
                    srcLang={source.captions.lang}
                    label={source.captions.label}
                    default
                  />
                ) : null}
              </video>
            )
          ) : null}
        </div>
      </div>
    </section>
  );
}
