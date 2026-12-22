import type { Metadata } from "next";

import { absoluteUrl, site } from "@/data/site";
import { skillGroups } from "@/data/skills";

/**
 * Keahlian inti untuk `knowsAbout`. Diambil dari sumber yang sama dengan
 * section Skills, jadi tidak ada daftar kedua yang bisa jadi kedaluwarsa.
 */
function coreSkills(): string[] {
  return skillGroups.flatMap((group) =>
    group.items.filter((item) => item.core).map((item) => item.name),
  );
}

/**
 * Pembuat metadata terpusat supaya setiap halaman otomatis punya title,
 * description, canonical URL, Open Graph, dan Twitter card (PRD FR-07).
 */
export function buildMetadata({
  title,
  description = site.description,
  path = "/",
  /** Path relatif ke OG image. Default memakai app/opengraph-image.tsx. */
  ogImage,
}: {
  title: string;
  description?: string;
  path?: string;
  ogImage?: string;
}): Metadata {
  const canonical = absoluteUrl(path);

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      type: "website",
      locale: site.locale,
      url: canonical,
      siteName: site.title,
      title,
      description,
      ...(ogImage ? { images: [{ url: absoluteUrl(ogImage) }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(ogImage ? { images: [absoluteUrl(ogImage)] } : {}),
    },
  };
}

/**
 * JSON-LD untuk homepage (PRD 17: "Structured data untuk Person").
 *
 * Dibungkus `ProfilePage` dengan Person sebagai `mainEntity` — format yang
 * dianjurkan Google untuk halaman profil seseorang. Tujuannya membantu mesin
 * pencari mengenali bahwa halaman ini *adalah* orang bernama "Abni Basit
 * Munawar", bukan sekadar halaman yang menyebut nama itu.
 *
 * `image` sengaja disertakan: tanpa foto, mesin pencari sulit membangun
 * entitas orang yang utuh dan cenderung memilih profil pihak ketiga.
 */
export function personJsonLd() {
  const person = {
    "@type": "Person",
    "@id": `${site.url}#person`,
    name: site.fullName,
    alternateName: [site.name, "Abni", site.githubUsername],
    jobTitle: site.role,
    description: site.tagline,
    url: site.url,
    image: absoluteUrl("/images/abni-photo.jpg"),
    email: `mailto:${site.email}`,
    knowsAbout: coreSkills(),
    address: {
      "@type": "PostalAddress",
      addressLocality: site.location,
      addressCountry: "ID",
    },
    sameAs: [
      `https://github.com/${site.githubUsername}`,
      site.linkedinUrl,
      ...(site.twitterUrl ? [site.twitterUrl] : []),
    ],
  };

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${site.url}#profilepage`,
        url: site.url,
        name: site.title,
        description: site.description,
        mainEntity: { "@id": `${site.url}#person` },
        isPartOf: { "@id": `${site.url}#website` },
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}#website`,
        url: site.url,
        name: site.fullName,
        alternateName: [site.name, `${site.name} Portfolio`],
        inLanguage: site.lang,
        publisher: { "@id": `${site.url}#person` },
      },
      person,
    ],
  };
}

/** JSON-LD CreativeWork untuk halaman detail project (PRD 17). */
export function projectJsonLd({
  title,
  description,
  path,
  year,
  stack,
}: {
  title: string;
  description: string;
  path: string;
  year: string;
  stack: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: title,
    description,
    url: absoluteUrl(path),
    dateCreated: year,
    keywords: stack.join(", "),
    author: {
      "@type": "Person",
      name: site.fullName,
      url: site.url,
    },
  };
}
