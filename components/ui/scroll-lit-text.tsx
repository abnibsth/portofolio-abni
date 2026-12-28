"use client";

import { Fragment, useEffect, useRef, type CSSProperties } from "react";

/**
 * Paragraf yang kata-katanya menyala satu per satu mengikuti scroll.
 *
 * Hanya di layar lebar; di ponsel teksnya langsung tampil penuh.
 *
 * Komponen ini hanya menulis satu angka, `--lit` (jumlah kata yang sudah
 * menyala); redup-terangnya dihitung .scroll-word di globals.css. Tanpa
 * JavaScript atau dengan reduced-motion, `--lit` tidak pernah diisi dan
 * seluruh teks tampil penuh.
 */
export function ScrollLitText({
  paragraphs,
  className,
}: {
  paragraphs: string[];
  className?: string;
}) {
  const root = useRef<HTMLDivElement>(null);
  const words = paragraphs.map((paragraph) => paragraph.split(" "));
  const total = words.reduce((sum, list) => sum + list.length, 0);

  useEffect(() => {
    const element = root.current;
    const animated = window.matchMedia(
      "(min-width: 64rem) and (prefers-reduced-motion: no-preference)",
    );
    if (!element || !animated.matches) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const { top, height } = element.getBoundingClientRect();
      const view = window.innerHeight;
      const progress = (view * 0.8 - top) / (height + view * 0.1);
      // +6 supaya kata-kata terakhir sempat menyala penuh.
      const lit = Math.min(1, Math.max(0, progress)) * (total + 6);
      element.style.setProperty("--lit", lit.toFixed(1));
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [total]);

  return (
    <div ref={root} className={className}>
      {words.map((list, p) => {
        const offset = words
          .slice(0, p)
          .reduce((sum, previous) => sum + previous.length, 0);
        return (
          <p key={p}>
            {list.map((word, i) => (
              <Fragment key={i}>
                {i > 0 ? " " : null}
                <span
                  className="scroll-word"
                  style={{ "--i": offset + i } as CSSProperties}
                >
                  {word}
                </span>
              </Fragment>
            ))}
          </p>
        );
      })}
    </div>
  );
}
