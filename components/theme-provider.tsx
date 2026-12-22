"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

type Theme = "light" | "dark" | "system";

type ThemeContextType = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  resolvedTheme: "light" | "dark";
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

/** Samakan dengan THEME_COLORS di app/layout.tsx dan token di globals.css. */
const THEME_COLORS = { light: "#faf9f6", dark: "#0b0b0b" } as const;

function prefersDark(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
  );
}

/**
 * Catatan: tidak ada prop `attribute`. Provider ini selalu memasang kelas
 * `.dark` sekaligus atribut `data-theme` — keduanya dipakai globals.css —
 * jadi prop itu dulu hanya janji yang tidak pernah ditepati.
 */
export function ThemeProvider({
  children,
  defaultTheme = "light",
}: {
  children: React.ReactNode;
  defaultTheme?: Theme;
}) {
  /**
   * Dibaca lewat lazy initializer, bukan useEffect, supaya render pertama di
   * klien sudah memakai tema tersimpan. Kalau dibaca di useEffect, ikon
   * matahari/bulan sempat salah satu frame setelah hidrasi.
   */
  const [theme, setThemeState] = useState<Theme>(() => {
    if (typeof window === "undefined") return defaultTheme;
    try {
      const saved = localStorage.getItem("theme");
      if (saved === "light" || saved === "dark" || saved === "system") return saved;
    } catch {
      // Mode privat / storage diblokir — pakai default.
    }
    return defaultTheme;
  });

  /**
   * Preferensi OS disimpan terpisah supaya perubahannya memicu render ulang.
   * Kalau hanya dihitung ulang dari `theme`, menyetel state ke nilai yang sama
   * ("system") akan diabaikan React dan tampilan tidak pernah ikut berubah.
   */
  const [systemDark, setSystemDark] = useState(prefersDark);

  const resolvedTheme: "light" | "dark" =
    theme === "system" ? (systemDark ? "dark" : "light") : theme;

  useEffect(() => {
    const root = document.documentElement;
    const isDark = resolvedTheme === "dark";

    root.classList.toggle("dark", isDark);
    root.setAttribute("data-theme", isDark ? "dark" : "light");

    // Warnai UI browser (address bar di mobile) agar tidak lagi terkunci terang.
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", isDark ? THEME_COLORS.dark : THEME_COLORS.light);

    try {
      localStorage.setItem("theme", theme);
    } catch {
      // Pilihan tetap berlaku untuk sesi ini.
    }
  }, [theme, resolvedTheme]);

  /** Ikuti perubahan preferensi OS selama mode "system" dipilih. */
  useEffect(() => {
    // Nilai awalnya sudah dibaca lewat lazy initializer useState di atas,
    // jadi di sini cukup berlangganan perubahannya saja.
    const query = window.matchMedia("(prefers-color-scheme: dark)");
    const sync = (event: MediaQueryListEvent) => setSystemDark(event.matches);
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, resolvedTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
