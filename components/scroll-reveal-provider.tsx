"use client";

import { useEffect } from "react";

/**
 * ScrollRevealProvider — Sistem Staggered Scroll Reveal (Fade-up Berjenjang).
 *
 * Mengamati semua elemen dengan kelas `.reveal` menggunakan IntersectionObserver,
 * lalu memberikan kelas `.is-visible` dan indeks stagger otomatis (`--stagger-index`)
 * sehingga kartu & elemen pada grid akan muncul berurutan secara berjenjang saat di-scroll.
 */
export function ScrollRevealProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    /** Elemen yang sudah pernah didaftarkan, agar tidak diamati dua kali. */
    const registered = new WeakSet<Element>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          // Unobserve jika sudah muncul agar performa tetap ringan
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -40px 0px",
      },
    );

    // 1. Inisialisasi indeks stagger per parent container
    const setupStaggerIndexes = () => {
      const parentContainers = document.querySelectorAll(".grid, .flex, dl, ul, section");
      parentContainers.forEach((parent) => {
        const reveals = parent.querySelectorAll(":scope > .reveal, :scope > * > .reveal");
        reveals.forEach((el, index) => {
          (el as HTMLElement).style.setProperty("--stagger-index", index.toString());
        });
      });

      // Berikan fallback index 0 untuk reveal mandiri
      document.querySelectorAll(".reveal").forEach((el) => {
        if (!(el as HTMLElement).style.getPropertyValue("--stagger-index")) {
          (el as HTMLElement).style.setProperty("--stagger-index", "0");
        }
      });
    };

    const scan = () => {
      setupStaggerIndexes();
      document.querySelectorAll(".reveal:not(.is-visible)").forEach((el) => {
        if (registered.has(el)) return;
        registered.add(el);
        observer.observe(el);
      });
    };

    scan();

    /**
     * 2. Elemen `.reveal` yang baru muncul SETELAH mount — misalnya kartu event
     * saat pindah halaman — tidak akan pernah teramati kalau DOM hanya dipindai
     * sekali. Karena `.reveal` dimulai dari `opacity: 0`, elemen semacam itu
     * akan tak terlihat selamanya. MutationObserver menutup celah tersebut.
     *
     * Hanya `childList` yang diamati, bukan `attributes`, supaya penulisan gaya
     * per-frame (mis. kursor kustom) tidak memicu pemindaian ulang. Pemindaian
     * juga ditunda ke frame berikutnya agar satu rentetan perubahan DOM cukup
     * diproses sekali.
     */
    let frame = 0;
    const domWatcher = new MutationObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(scan);
    });
    domWatcher.observe(document.body, { childList: true, subtree: true });

    return () => {
      cancelAnimationFrame(frame);
      domWatcher.disconnect();
      observer.disconnect();
    };
  }, []);

  return <>{children}</>;
}
