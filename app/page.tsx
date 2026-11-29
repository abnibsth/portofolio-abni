import { GitHubActivity } from "@/components/github/github-activity";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { ExperienceSection } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { SelectedWork } from "@/components/sections/selected-work";
import { Skills } from "@/components/sections/skills";
import { featuredProjects, projects, toProjectCardData } from "@/data/projects";
import { personJsonLd } from "@/lib/metadata";

/**
 * Homepage — single page dengan halaman detail terpisah untuk project
 * (PRD 9: "Versi awal dapat menggunakan format single-page").
 *
 * Urutan section dipilih mengikuti pertanyaan yang muncul di kepala recruiter:
 * siapa ini (Hero) → apa buktinya (Work) → latar belakangnya (About) →
 * teknologinya (Skills) → jam terbangnya (Experience) → masih aktif?
 * (GitHub) → cara menghubungi (Contact).
 */
export default function HomePage() {
  return (
    <>
      {/* Structured data Person (PRD 17). Dirender di server, tidak menambah
          JavaScript apa pun ke browser. */}
      <script
        type="application/ld+json"
        // JSON.stringify atas objek yang kita susun sendiri — tidak ada input
        // dari luar yang masuk ke sini.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd()) }}
      />

      <Hero />
      <SelectedWork featuredProjects={featuredProjects.map(toProjectCardData)} projectCount={projects.length} />
      <About />
      <Skills />
      <ExperienceSection />

      <GitHubActivity />

      <Contact />
    </>
  );
}
