import { expect, test } from "@playwright/test";

import { projects } from "@/data/projects";

test.beforeEach(async ({ page }) => {
  await page.route("https://api.counterapi.dev/**", (route) =>
    route.fulfill({ json: { data: { up_count: 1234 } } }),
  );
});

const toIndonesian = "Switch to Bahasa Indonesia";
const toEnglish = "Ganti ke bahasa Inggris";

test("switches the homepage UI and formats visit counts in both languages", async ({
  page,
}) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "GitHub Activity", level: 2 }),
  ).toBeVisible();
  await expect(page.getByText("Visits: 1,234")).toBeVisible();
  await page.getByRole("button", { name: toIndonesian }).click();
  await expect(
    page.getByRole("heading", { name: "Aktivitas GitHub", level: 2 }),
  ).toBeVisible();
  await expect(
    page.getByText(/Lokakarya eksplorasi dan integrasi model Qwen/),
  ).toBeVisible();
  await expect(page.getByText("Riwayat kerja & rekomendasi")).toBeVisible();
  await expect(page.getByText("Kunjungan: 1.234")).toBeVisible();
  await page.getByRole("button", { name: toEnglish }).click();
  await expect(page.getByText("Work history & recommendations")).toBeVisible();
  await expect(page.getByText("Visits: 1,234")).toBeVisible();
});

test("switches case study copy, labels and preview together and keeps the locale after reload", async ({
  page,
}) => {
  await page.goto("/projects/kulkas-berisi");
  await expect(
    page.getByRole("heading", { name: "Context", exact: true }),
  ).toBeVisible();
  await page.getByRole("button", { name: toIndonesian }).click();
  await expect(
    page.getByRole("heading", { name: "Konteks", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText(/Banyak rumah tangga dan mahasiswa membuang/),
  ).toBeVisible();
  await expect(
    page.getByText("Belum Ditayangkan", { exact: true }).first(),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Buka Pratinjau Interaktif" }),
  ).toBeVisible();
  await expect(page.getByRole("heading", { name: "Keputusan Teknis" })).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Tantangan & Pembelajaran" }),
  ).toBeVisible();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("lang", "id");
  await expect(
    page.getByRole("heading", { name: "Solusi", exact: true }),
  ).toBeVisible();
  await page.getByRole("button", { name: toEnglish }).click();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(
    page.getByRole("heading", { name: "Solution", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Launch Interactive Preview" }),
  ).toBeVisible();
});

test("applies the selected language across the archive and other project case studies", async ({
  page,
}) => {
  await page.goto("/projects");
  await page.getByRole("button", { name: toIndonesian }).click();
  await expect(page.getByRole("heading", { name: "Semua Proyek" })).toBeVisible();
  await expect(page.getByText(/Platform manajemen kedai kopi/)).toBeVisible();
  // Dihitung dari data, bukan angka tetap, supaya tidak basi tiap ada project
  // baru — jumlah inilah yang memang dijanjikan halaman arsip.
  await expect(
    page.getByRole("link", { name: "Studi Kasus", exact: true }),
  ).toHaveCount(projects.length);
  await page
    .getByRole("link", { name: "Studi Kasus", exact: true })
    .and(page.locator('a[href="/projects/ngopi-go"]'))
    .click();
  await expect(page).toHaveURL(/\/projects\/ngopi-go$/);
  await expect(page.getByRole("heading", { name: "Konteks" })).toBeVisible();
  await expect(
    page.getByText(/Banyak kedai kopi skala kecil hingga menengah/),
  ).toBeVisible();
  await page.getByRole("link", { name: "Semua Proyek" }).click();
  for (const [slug, title] of [
    ["cek-api", "Cek API — Pemantau Kunci API"],
    ["pelita-hati", "Pelita Hati — Posyandu Digital"],
  ]) {
    await page
      .getByRole("link", { name: "Studi Kasus", exact: true })
      .and(page.locator(`a[href="/projects/${slug}"]`))
      .click();
    await expect(page.getByRole("heading", { name: title, exact: true })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Kontribusi Saya" })).toBeVisible();
    await page.getByRole("link", { name: "Semua Proyek" }).click();
  }
  await page.getByRole("button", { name: toEnglish }).click();
  await expect(page.getByRole("heading", { name: "All Projects" })).toBeVisible();
  await expect(
    page.getByText(/full-stack coffee shop management platform/),
  ).toBeVisible();
});
