import type { GitHubProfile, GitHubRepository } from "@/types";
import { site } from "./site";

/**
 * ============================================================================
 * FALLBACK GITHUB
 * ============================================================================
 * Dipakai saat GitHub API gagal, kena rate limit, atau username belum diisi.
 * Tujuannya: section GitHub TIDAK PERNAH hilang dan TIDAK PERNAH menampilkan
 * pesan error teknis ke recruiter (PRD 10.7 "Error Handling").
 *
 * ATURAN PALING PENTING: isinya harus repository yang BENAR-BENAR ADA.
 *
 * Sebelumnya file ini masih berisi contoh bawaan template (sistem-kasir-umkm,
 * dashboard-analitik-konten, katalog-produk-headless) yang tidak pernah
 * diganti. Ketiganya tidak ada di GitHub — semua tautannya 404. Karena di
 * produksi API GitHub hampir selalu kena rate limit tanpa GITHUB_TOKEN, yang
 * tampil ke pengunjung justru ketiga repo fiktif itu. Fallback yang berbohong
 * jauh lebih merugikan daripada section yang kosong.
 *
 * Data di bawah disalin dari GitHub API pada 23 Desember 2026.
 */

export const fallbackProfile: GitHubProfile = {
  login: site.githubUsername,
  name: "Abni Basit Munawar",
  bio: "Developer",
  avatarUrl: "https://avatars.githubusercontent.com/u/119865980?v=4",
  url: `https://github.com/${site.githubUsername}`,
  publicRepos: 53,
  followers: 18,
  following: 14,
};

/**
 * [GANTI] Repository unggulan versi manual.
 * Urutan array = urutan tampil.
 */
export const fallbackRepositories: GitHubRepository[] = [
  {
    name: "creatorflow",
    description:
      "Workspace manajemen ide, naskah, produksi, dan jadwal publikasi konten untuk kreator (Next.js + Laravel Go).",
    url: `https://github.com/${site.githubUsername}/creatorflow`,
    homepage: null,
    language: "TypeScript",
    stars: 0,
    forks: 0,
    updatedAt: "2026-12-20T14:58:40Z",
    topics: [],
  },
  {
    name: "logiclab",
    description:
      "A coding practice and technical interview preparation platform built with Next.js and Laravel Rust.",
    url: `https://github.com/${site.githubUsername}/logiclab`,
    homepage: null,
    language: "TypeScript",
    stars: 0,
    forks: 0,
    updatedAt: "2026-12-15T17:19:32Z",
    topics: [],
  },
  {
    name: "pantaudrop",
    description:
      "Automated Price & Restock Radar — Zero-friction URL monitoring for Steam, Shopify & Indonesian retail with instant Telegram & Discord alerts.",
    url: `https://github.com/${site.githubUsername}/pantaudrop`,
    homepage: null,
    language: "TypeScript",
    stars: 0,
    forks: 0,
    updatedAt: "2026-11-28T14:54:28Z",
    topics: [],
  },
];

/**
 * [OPSIONAL] Nama repository yang selalu ditampilkan lebih dulu saat data
 * live berhasil diambil, apa pun urutan aslinya dari GitHub.
 * Kosongkan array ini kalau ingin murni diurutkan dari yang terbaru.
 *
 * Sebelumnya isinya nama repo contoh yang tidak ada, sehingga pengurutan ini
 * tidak pernah berpengaruh apa pun dan urutan live jatuh ke "paling baru
 * di-push" — yang membuat repo profil `abnibsth` (isinya hanya README) muncul
 * di urutan pertama.
 */
export const pinnedRepositoryNames: string[] = [
  "creatorflow",
  "logiclab",
  "pantaudrop",
];
