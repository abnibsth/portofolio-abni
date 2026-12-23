/**
 * Semua tipe data konten portfolio.
 * Data aslinya ada di folder `data/`. Kalau kamu menambah field baru,
 * tambahkan di sini dulu supaya TypeScript memandu pengisiannya.
 */

/* -------------------------------------------------------------------------- */
/* Project                                                                     */
/* -------------------------------------------------------------------------- */

export type ProjectStatus = "Live" | "Not Deployed" | "Selesai" | "Dalam pengembangan" | "Arsip";

/**
 * Kategori kasar untuk filter di halaman arsip.
 *
 * Sengaja dibuat lebih luas daripada field `type` yang deskriptif: `type`
 * dipakai untuk dibaca manusia di halaman detail ("Coffee Shop Ordering & POS
 * Platform"), sementara kategori harus cukup umum supaya beberapa project bisa
 * berbagi satu kelompok. Filter yang setiap pilihannya hanya berisi satu
 * project tidak ada gunanya.
 *
 * Teks tampilannya ada di data/project-labels.ts (EN & ID).
 */
export type ProjectCategory = "fullstack" | "ai" | "tool" | "web";

/** `cover` is the thumbnail and fallback for every preview type. */
export type ProjectPreviewConfig =
  | { type: "screenshot" }
  | { type: "figma"; url: string; kind?: "prototype" | "showcase" }
  | { type: "live-demo"; url: string }
  | { type: "video"; src: string; captions?: { src: string; lang: string; label: string } };

export type ProjectImage = {
  /** Path relatif dari /public, contoh: "/images/projects/nama.svg" */
  src: string;
  /** Wajib diisi deskriptif — dibaca screen reader (PRD 18). */
  alt: string;
  altId: string;
  width: number;
  height: number;
} & ({ caption?: never; captionId?: never } | { caption: string; captionId: string });

export type ProjectSection = {
  heading: string;
  /** Tiap item = satu paragraf. */
  body: string[];
};

export type ProjectRoleFeatureGroup = {
  role: string;
  access: string;
  summary: string;
  features: Array<{
    title: string;
    description: string;
  }>;
};

export type ProjectArchitectureNode = {
  id: string;
  label: string;
  sublabel: string;
  detail: string;
  layer: "client" | "server" | "external";
};

export type ProjectArchitectureFlow = {
  from: string;
  to: string;
  protocol: string;
  note: string;
};

export type ProjectArchitecture = {
  summary: string;
  nodes: ProjectArchitectureNode[];
  flows: ProjectArchitectureFlow[];
  syncNote: string;
};

export type ProjectWorkflowStep = {
  step: string;
  title: string;
  detail: string;
};

export type ProjectPaymentBranch = {
  name: string;
  tag: string;
  steps: string[];
};

export type ProjectWorkflow = {
  sectionTitle?: string;
  summary: string;
  steps: ProjectWorkflowStep[];
  paymentBranchesTitle: string;
  paymentBranches: ProjectPaymentBranch[];
};

type ProjectContent = {
  /** Dipakai sebagai URL: /projects/<slug> */
  slug: string;
  title: string;
  /** Satu kalimat. Muncul di kartu project dan meta description. */
  summary: string;
  /** Tahun pengerjaan, contoh: "2025". */
  year: string;
  /** Contoh: "Web App", "Landing Page", "Dashboard". */
  type: string;
  /** Peran kamu, contoh: "Frontend Developer · Solo". */
  role: string;
  /** Rentang waktu, contoh: "Mar – Mei 2025". */
  timeline: string;
  status: ProjectStatus;
  /** Teknologi utama. Tampil sebagai daftar, bukan progress bar (PRD 10.5). */
  stack: string[];
  /** URL demo publik. Kosongkan (undefined) kalau belum ada. */
  demoUrl?: string;
  /** URL repository GitHub. Kosongkan kalau private. */
  repoUrl?: string;
  cover: ProjectImage;
  /** Defaults to the screenshot when omitted. Live demos must allow framing. */
  preview?: ProjectPreviewConfig;
  /** Kategori untuk filter di /projects. */
  category: ProjectCategory;
  /** Tampil di homepage bila true. Batas 3–5 project (PRD 10.2). */
  featured: boolean;
  /**
   * Urutan tampil, kecil lebih dulu. Dipakai di homepage maupun arsip, jadi
   * urutannya konsisten dan tidak bergantung pada posisi di dalam array.
   */
  order: number;

  /* --- Isi case study (PRD 10.3) --- */
  context: string[];
  problem: string[];
  solution: string[];
  contribution: string[];
  roleFeatures?: ProjectRoleFeatureGroup[];
  architecture?: ProjectArchitecture;
  workflow?: ProjectWorkflow;
  technicalDecisions: ProjectSection[];
  challenges: ProjectSection[];
  /** Hasil terukur atau learning outcome. */
  results: string[];
  gallery: ProjectImage[];
};

export type Project = ProjectContent & { id: ProjectCopy };

export type ProjectCopy = Pick<
  ProjectContent,
  | "title"
  | "summary"
  | "type"
  | "role"
  | "timeline"
  | "context"
  | "problem"
  | "solution"
  | "contribution"
  | "roleFeatures"
  | "architecture"
  | "workflow"
  | "technicalDecisions"
  | "challenges"
  | "results"
>;

export type ProjectCardData = Pick<
  Project,
  | "slug"
  | "title"
  | "summary"
  | "role"
  | "status"
  | "demoUrl"
  | "repoUrl"
  | "cover"
  | "stack"
  | "category"
> & { id: Pick<ProjectCopy, "title" | "summary" | "role"> };

/* -------------------------------------------------------------------------- */
/* Experience                                                                  */
/* -------------------------------------------------------------------------- */

export type ExperienceKind =
  | "Full-time"
  | "Internship"
  | "Freelance"
  | "Kontrak"
  | "Contract"
  | "Organisasi"
  | "Bootcamp"
  | "Kursus"
  | "Proyek Mandiri";

export type Experience = {
  organization: string;
  role: string;
  kind: ExperienceKind;
  /** Contoh: "2024 — Sekarang". Ditampilkan apa adanya. */
  period: string;
  /** Contoh: "Jakarta, Indonesia" atau "Remote". */
  location: string;
  summary: string;
  /** Utamakan pencapaian, bukan daftar tugas (PRD 10.6). */
  achievements: string[];
  stack: string[];
  /**
   * [OPSIONAL] Produk yang benar-benar tayang dari peran ini. Bukti yang bisa
   * diklik jauh lebih kuat daripada deskripsi pekerjaan — pastikan URL-nya
   * hidup, karena tautan mati di portofolio justru merugikan.
   */
  links?: Array<{ label: string; href: string }>;
};

/* -------------------------------------------------------------------------- */
/* Skills                                                                      */
/* -------------------------------------------------------------------------- */

export type Skill = {
  name: string;
  /** true = skill inti, dibedakan secara visual dari skill pendukung. */
  core?: boolean;
};

export type SkillGroup = {
  title: string;
  /** Satu kalimat konteks: kamu pakai ini untuk apa. */
  note: string;
  items: Skill[];
};

/* -------------------------------------------------------------------------- */
/* GitHub                                                                      */
/* -------------------------------------------------------------------------- */

export type GitHubRepository = {
  name: string;
  description: string | null;
  url: string;
  homepage: string | null;
  language: string | null;
  stars: number;
  forks: number;
  /** ISO 8601 string dari GitHub API. */
  updatedAt: string;
  topics: string[];
};

export type GitHubProfile = {
  login: string;
  name: string | null;
  bio: string | null;
  avatarUrl: string | null;
  url: string;
  publicRepos: number;
  followers: number;
  following: number;
};

export type GitHubData = {
  profile: GitHubProfile;
  featured: GitHubRepository[];
  recent: GitHubRepository[];
  /**
   * "live"     = data segar dari GitHub API.
   * "fallback" = API gagal / tidak dikonfigurasi, memakai data lokal.
   * Dipakai untuk menyesuaikan copy, bukan untuk menampilkan error teknis.
   */
  source: "live" | "fallback";
};

/* -------------------------------------------------------------------------- */
/* Analytics                                                                   */
/* -------------------------------------------------------------------------- */

/**
 * Daftar tetap event analytics (PRD 21).
 *
 * Tipenya union, bukan string, supaya salah tulis nama event menjadi error
 * TypeScript — bukan data kotor yang baru ketahuan berbulan-bulan kemudian.
 * Tipe ini tinggal di sini (bukan di lib/analytics.ts) supaya Server Component
 * bisa memakainya tanpa mengimpor modul client.
 */
export type AnalyticsEvent =
  | "view_project"
  | "click_project_demo"
  | "click_github_repository"
  | "click_github_profile"
  | "download_resume"
  | "click_linkedin"
  | "click_email"
  | "click_twitter"
  | "click_whatsapp";

/* -------------------------------------------------------------------------- */
/* Social                                                                      */
/* -------------------------------------------------------------------------- */

export type SocialLink = {
  label: string;
  href: string;
  /** Teks pendek yang tampil di bawah label pada section Contact. */
  hint: string;
  hintId?: string;
  /** Event analytics yang dikirim saat diklik. */
  event: AnalyticsEvent;
};
