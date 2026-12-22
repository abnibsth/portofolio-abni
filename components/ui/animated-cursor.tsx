"use client";

import React, { useEffect, useRef, useState } from "react";

const INTERACTIVE_SELECTOR =
  "a, button, input, textarea, select, [role='button'], .clickable, .group, label, summary";

/**
 * AnimatedCursor — Cursor animasi berbentuk lingkaran (ala react-animated-cursor).
 *
 * Menggunakan mix-blend-difference agar kursor tampil hitam di latar terang
 * dan putih di latar gelap secara otomatis, serta membesar saat mengarahkan
 * kursor ke tombol atau tautan interaktif.
 *
 * Posisi ditulis langsung ke DOM lewat ref, bukan lewat state, supaya gerakan
 * mouse tidak memicu render ulang React puluhan kali per detik.
 */
export function AnimatedCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  /** Target (posisi mouse terkini) dan posisi ring yang mengejar target. */
  const target = useRef({ x: -100, y: -100 });
  const trailing = useRef({ x: -100, y: -100 });

  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  /**
   * Kursor kustom dimatikan di perangkat sentuh, layar sempit, dan untuk
   * pembaca yang meminta gerakan dikurangi — mengganti kursor sistem dengan
   * elemen yang bergerak dengan jeda justru menyulitkan sebagian orang.
   *
   * Dihitung lewat lazy initializer, bukan useEffect. Tidak ada risiko beda
   * markup server/klien karena komponen ini tetap merender `null` sampai
   * gerakan mouse pertama terdeteksi.
   */
  const [enabled] = useState(() => {
    if (typeof window === "undefined") return false;
    return (
      window.matchMedia("(pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
      window.innerWidth >= 768
    );
  });

  useEffect(() => {
    if (!enabled) return;

    document.documentElement.classList.add("custom-cursor-active");

    const onMouseMove = (e: MouseEvent) => {
      target.current = { x: e.clientX, y: e.clientY };
      setIsVisible(true);
    };

    const onMouseDown = () => setIsClicked(true);
    const onMouseUp = () => setIsClicked(false);
    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    const onMouseOver = (e: MouseEvent) => {
      const element = e.target as HTMLElement | null;
      setIsHovered(Boolean(element?.closest?.(INTERACTIVE_SELECTOR)));
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);
    window.addEventListener("mouseover", onMouseOver);
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);

    // Satu loop rAF yang stabil sepanjang umur komponen. Sebelumnya loop ini
    // dibongkar-pasang setiap `position` berubah, yakni setiap gerakan mouse.
    let frame = 0;
    const follow = () => {
      const next = trailing.current;
      next.x += (target.current.x - next.x) * 0.2;
      next.y += (target.current.y - next.y) * 0.2;

      if (dot.current) {
        dot.current.style.translate = `${target.current.x - 4}px ${target.current.y - 4}px`;
      }
      if (ring.current) {
        ring.current.style.translate = `${next.x - 18}px ${next.y - 18}px`;
      }

      frame = requestAnimationFrame(follow);
    };
    frame = requestAnimationFrame(follow);

    return () => {
      cancelAnimationFrame(frame);
      document.documentElement.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      window.removeEventListener("mouseover", onMouseOver);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
    };
  }, [enabled]);

  if (!enabled || !isVisible) return null;

  const dotScale = isClicked ? 2.5 : isHovered ? 1.5 : 1;
  const ringScale = isClicked ? 2.2 : isHovered ? 1.5 : 1;

  return (
    <>
      {/* Inner Black/White Circular Dot */}
      <div
        ref={dot}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[99999] h-2 w-2 rounded-full bg-white mix-blend-difference transition-[scale] duration-150 ease-out"
        style={{ scale: dotScale }}
      />

      {/* Outer Black/White Circular Ring */}
      <div
        ref={ring}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[99998] h-9 w-9 rounded-full border border-white/80 bg-white/20 mix-blend-difference transition-[scale] duration-200 ease-out"
        style={{ scale: ringScale }}
      />
    </>
  );
}
