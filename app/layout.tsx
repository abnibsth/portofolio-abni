import type { Metadata, Viewport } from "next";

import { Geist, Geist_Mono, Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { SkipLink } from "@/components/layout/skip-link";
import { AnimatedCursor } from "@/components/ui/animated-cursor";
import { LanguageProvider } from "@/components/language-provider";
import { ScrollRevealProvider } from "@/components/scroll-reveal-provider";
import { ThemeProvider } from "@/components/theme-provider";
import { site } from "@/data/site";

import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

const gaId = process.env.NEXT_PUBLIC_GA_ID;
const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;
/** Token Bing Webmaster Tools. Situs ini baru terdaftar di Google. */
const bingVerification = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    // Nama lengkap, supaya judul setiap halaman dalam ("Kulkas Berisi — Abni
    // Basit Munawar") ikut jadi sinyal untuk pencarian nama lengkap.
    template: `%s — ${site.fullName}`,
  },
  description: site.description,
  keywords: [...site.keywords],
  authors: [{ name: site.fullName, url: site.url }],
  creator: site.fullName,
  alternates: { canonical: "/" },
  verification: {
    // Env var-nya dulu dibaca tapi tidak pernah dipakai, sementara kodenya
    // mengunci satu token. Kini token domain ini jadi nilai bawaan dan bisa
    // ditimpa lewat environment variable saat deploy ke domain lain.
    google:
      googleVerification ?? "D7SKv9LxuJjfhYWoG7O18GGzx0rMK5RFwsaL6gi4eds",
    // Tag-nya hanya ditulis kalau token-nya diisi, jadi tidak ada meta kosong
    // saat variabel ini belum diset.
    ...(bingVerification ? { other: { "msvalidate.01": bingVerification } } : {}),
  },
  // Ikon sengaja tidak di-override di sini. Next.js otomatis mendeteksi
  // `app/icon.tsx` + `app/apple-icon.tsx` dan menuliskan <link rel="icon">
  // yang benar — lengkap dengan hash cache-busting. Menunjuk langsung ke
  // foto JPEG 222 KB seperti sebelumnya membuat browser mengunduh berkas
  // besar hanya untuk kotak 32×32, dan sebagian browser menolaknya.
  openGraph: {
    type: "website",
    locale: site.locale,
    url: site.url,
    siteName: site.fullName,
    title: site.title,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

/**
 * `colorScheme: "light dark"` memberi tahu browser bahwa situs ini mendukung
 * kedua mode, sehingga scrollbar, kolom input, dan kontrol form bawaan ikut
 * gelap saat tema gelap aktif — sebelumnya dipaksa `"light"` sehingga UI
 * bawaan browser tetap putih di tengah halaman hitam.
 *
 * `theme-color` tidak diekspor di sini karena temanya dipilih manual lewat
 * localStorage, bukan mengikuti `prefers-color-scheme`. Tag-nya dirender di
 * <head> lalu disinkronkan oleh skrip anti-kedip di bawah dan ThemeProvider.
 */
export const viewport: Viewport = {
  colorScheme: "light dark",
};

/** Dibaca oleh skrip anti-kedip dan ThemeProvider. Samakan dengan globals.css. */
const THEME_COLORS = { light: "#faf9f6", dark: "#0b0b0b" } as const;

/**
 * Skrip anti-kedip (FOUC). Dijalankan sebelum paint pertama, sehingga pembaca
 * yang memilih tema gelap atau bahasa Indonesia tidak lagi melihat kilatan
 * tampilan terang/Inggris sepersekian detik setiap kali memuat halaman.
 *
 * Harus tetap inline dan sinkron — kalau dipindah ke useEffect, kedipnya
 * kembali. Dibungkus try/catch karena localStorage bisa dilarang di mode
 * privat atau saat cookie pihak ketiga diblokir.
 */
const noFlashScript = `
(function(){try{
  var d=document.documentElement;
  var t=localStorage.getItem("theme")||"light";
  var dark=t==="dark"||(t==="system"&&window.matchMedia("(prefers-color-scheme: dark)").matches);
  d.classList.toggle("dark",dark);
  d.setAttribute("data-theme",dark?"dark":"light");
  var m=document.querySelector('meta[name="theme-color"]');
  if(m)m.setAttribute("content",dark?"${THEME_COLORS.dark}":"${THEME_COLORS.light}");
  var l=localStorage.getItem("portfolio_lang");
  if(l==="en"||l==="id")d.lang=l;
}catch(e){}})();
`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    // suppressHydrationWarning: skrip anti-kedip di bawah sengaja mengubah
    // `class`, `data-theme`, dan `lang` sebelum React hidrasi, jadi markup
    // server dan klien memang berbeda di atribut-atribut itu saja.
    <html
      lang={site.lang}
      suppressHydrationWarning
      className={`${plusJakartaSans.variable} ${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <head>
        <meta name="theme-color" content={THEME_COLORS.light} />
        <script dangerouslySetInnerHTML={{ __html: noFlashScript }} />
      </head>
      <body className="flex min-h-dvh flex-col bg-paper text-ink transition-colors duration-200">
        <ThemeProvider defaultTheme="light">
          <LanguageProvider>
            <AnimatedCursor />
            <ScrollRevealProvider>
              <SkipLink />

              <SiteHeader />

              <main id="main" className="flex-1">
                {children}
              </main>

              <SiteFooter />

              <Analytics />
              {gaId ? (
                <>
                  <Script
                    src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
                    strategy="afterInteractive"
                  />
                  <Script id="google-analytics" strategy="afterInteractive">
                    {`
                      window.dataLayer = window.dataLayer || [];
                      function gtag(){dataLayer.push(arguments);}
                      gtag('js', new Date());
                      gtag('config', '${gaId}');
                    `}
                  </Script>
                </>
              ) : null}
            </ScrollRevealProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
