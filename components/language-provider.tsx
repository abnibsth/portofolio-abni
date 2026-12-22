"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useState,
} from "react";
import { Language, TranslationSchema, translations } from "@/data/translations";

/**
 * useLayoutEffect di klien, useEffect di server.
 *
 * Bedanya menentukan di sini: layout effect dijalankan setelah DOM diperbarui
 * tapi SEBELUM browser melukis, dan setState di dalamnya di-flush pada commit
 * yang sama. Jadi pergantian bahasa sudah selesai sebelum pembaca melihat
 * apa pun. useEffect biasa berjalan SETELAH paint, yang berarti teks Inggris
 * sempat terlihat sekejap.
 *
 * Pemilihan hook-nya berdasarkan konstanta tingkat modul, bukan kondisi yang
 * berubah-ubah, sehingga urutan hook tetap stabil di setiap render.
 */
const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

type LanguageContextType = {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: TranslationSchema;
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  /**
   * Render pertama WAJIB "en" — sama persis dengan yang dikirim server.
   *
   * Sebelumnya nilai ini dibaca langsung dari localStorage lewat lazy
   * initializer. Hasilnya: pembaca yang memilih Bahasa Indonesia membuat
   * seluruh teks halaman berbeda antara server dan klien, React menolak
   * hidrasi ("Hydration failed because the server rendered text didn't match
   * the client"), lalu membuang HTML server dan merender ulang semuanya di
   * browser. Kedipannya memang hilang, tapi ditukar dengan error dan kerja
   * ganda — pertukaran yang merugikan.
   */
  const [lang, setLangState] = useState<Language>("en");

  /**
   * Bahasa tersimpan diterapkan sesudah hidrasi tapi sebelum paint, sehingga
   * markup klien tetap cocok dengan server DAN tidak ada kedipan teks.
   * Sekaligus menjaga <html lang> tetap sinkron: skrip di layout memasangnya
   * sebelum paint pertama, tapi React mengembalikannya ke nilai server saat
   * hidrasi, jadi perlu ditegaskan ulang di sini.
   */
  useIsomorphicLayoutEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem("portfolio_lang");
    } catch {
      // The default still works when browser storage is unavailable.
    }
    if (saved === "en" || saved === "id") {
      setLangState(saved);
      document.documentElement.lang = saved;
    } else {
      document.documentElement.lang = "en";
    }
  }, []);

  /** Jaga <html lang> ikut berubah setiap pembaca mengganti bahasa. */
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    try {
      localStorage.setItem("portfolio_lang", newLang);
    } catch {
      // The selection still applies for this session.
    }
  };

  const toggleLang = () => {
    setLang(lang === "en" ? "id" : "en");
  };

  const t = translations[lang] || translations.en;

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
