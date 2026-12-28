"use client";

import { useEffect, useRef, useState } from "react";

import { useLanguage } from "@/components/language-provider";
import { useTheme } from "@/components/theme-provider";
import type { ChessPiece } from "@/components/three/chess-pieces";
import type { PieceScene, ScrollMode } from "@/components/three/piece-scene";
import { cn } from "@/lib/utils";

/**
 * Panggung satu bidak catur 3D.
 *
 * three.js dimuat lewat import() saat panggungnya mendekati layar, jadi tidak
 * ikut memperlambat teks. Kalau WebGL tidak tersedia, panggung ini kosong dan
 * isi lainnya tetap utuh.
 *
 * `interactive` menjadikannya tombol berlabel (hero). Tanpa itu panggungnya
 * murni dekorasi: tetap bisa diklik, tapi tidak menambah perhentian Tab.
 */
export function PieceStage({
  piece,
  scroll = "build",
  interactive = false,
  className,
}: {
  piece: ChessPiece | "lineup";
  scroll?: ScrollMode;
  interactive?: boolean;
  className?: string;
}) {
  const { t } = useLanguage();
  const { resolvedTheme } = useTheme();
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<PieceScene | null>(null);
  const theme = useRef(resolvedTheme);
  const [state, setState] = useState<"loading" | "ready" | "still">("loading");

  useEffect(() => {
    theme.current = resolvedTheme;
    scene.current?.setTheme(resolvedTheme);
  }, [resolvedTheme]);

  useEffect(() => {
    let cancelled = false;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const start = () =>
      import("@/components/three/piece-scene")
        .then(({ createPieceScene }) => {
          if (cancelled || !canvas.current) return;
          scene.current = createPieceScene(canvas.current, {
            piece,
            scroll,
            still,
            theme: theme.current,
          });
          setState(still ? "still" : "ready");
        })
        .catch(() => {
          // Tanpa WebGL panggung dibiarkan kosong; ini murni dekorasi.
        });

    // Panggung yang disembunyikan di layar kecil tidak pernah memicu ini,
    // jadi ponsel tidak menanggung biaya bidak yang tidak terlihat.
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        void start();
      },
      { rootMargin: "50% 0px" },
    );
    if (canvas.current) near.observe(canvas.current);

    return () => {
      cancelled = true;
      near.disconnect();
      scene.current?.dispose();
      scene.current = null;
    };
  }, [piece, scroll]);

  return (
    <div className={cn("relative", className)}>
      {/* Kanvas lebih besar dari kolomnya supaya kubus yang beterbangan tidak
          terpotong; klik tetap diterima tombol di atasnya. */}
      <canvas
        ref={canvas}
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute -inset-y-[14%] h-[128%] mask-x-from-88% mask-x-to-100% mask-y-from-86% mask-y-to-100%",
          piece === "lineup" ? "-inset-x-[8%] w-[116%]" : "-inset-x-[22%] w-[144%]",
        )}
      />
      {state === "ready" && !interactive ? (
        <div
          aria-hidden="true"
          onClick={() => scene.current?.burst()}
          className="absolute inset-0"
        />
      ) : null}
      {state === "ready" && interactive ? (
        <button
          type="button"
          onClick={() => scene.current?.burst()}
          aria-label={t.ui.breakKnight}
          className="absolute inset-0 flex cursor-pointer items-end justify-center"
        >
          <span aria-hidden="true" className="label translate-y-6">
            {t.ui.breakKnightHint}
          </span>
        </button>
      ) : null}
    </div>
  );
}
