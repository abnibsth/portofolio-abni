import { GitHubSection } from "@/components/github/github-section";
import { site } from "@/data/site";
import { getGitHubData } from "@/lib/github";

/** Repo tempat .github/workflows/snake.yml berjalan dan menyimpan hasilnya. */
const SNAKE_REPO = "portofolio-abni";
const SNAKE_SVG_URL = `https://raw.githubusercontent.com/${site.githubUsername}/${SNAKE_REPO}/output/github-snake.svg`;

const TIMEOUT_MS = 6000;
const REVALIDATE_SECONDS = 3600;

/**
 * Animasi ular pemakan grafik kontribusi, dihasilkan Platane/snk dari data
 * GitHub asli (lihat .github/workflows/snake.yml).
 *
 * SVG-nya di-inline, bukan dipasang lewat <img>, karena pewarnaannya memakai
 * CSS custom property (--cs, --ce, --c0..--c4). SVG di dalam <img> terisolasi
 * dan tidak bisa dijangkau CSS halaman, sehingga temanya tidak akan ikut
 * berganti. Inline juga berarti cukup satu berkas untuk kedua tema.
 *
 * Ukurannya ~86 KB mentah, tapi hanya ~14 KB setelah kompresi transport.
 */
async function getSnakeSvg(): Promise<string | null> {
  try {
    const res = await fetch(SNAKE_SVG_URL, {
      signal: AbortSignal.timeout(TIMEOUT_MS),
      next: { revalidate: REVALIDATE_SECONDS },
    });

    // 404 selama workflow-nya belum pernah jalan. Itu kondisi normal, bukan
    // error — situs tinggal memakai grafik cadangan di bawah.
    if (!res.ok) return null;

    const svg = await res.text();
    if (!svg.includes("<svg")) return null;
    return svg;
  } catch {
    return null;
  }
}

/**
 * Grafik kontribusi cadangan, dipakai selama SVG ular belum tersedia.
 *
 * Catatan penting: ghchart menulis warna di dalam atribut `style`
 * (`style="fill:#EEEEEE;…"`), BUKAN atribut `fill`. Kode sebelumnya mencari
 * `fill="#…"` sehingga tidak pernah cocok sekali pun — akibatnya 218 sel hari
 * kosong terkunci di #EEEEEE dan berubah jadi dinding putih menyilaukan saat
 * tema gelap. Penggantian di bawah menyasar bentuk yang benar.
 */
async function getFallbackChart(username: string): Promise<string | null> {
  try {
    const res = await fetch(`https://ghchart.rshah.org/216e39/${username}`, {
      signal: AbortSignal.timeout(TIMEOUT_MS),
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (!res.ok) return null;

    const svg = await res.text();
    return (
      svg
        .replaceAll(/<rect\s/g, '<rect rx="5" ry="5" ')
        // Buang deklarasi `fill` dari atribut style lalu serahkan ke kelas,
        // supaya warnanya bisa mengikuti tema. Sisa deklarasi (shape-rendering)
        // sengaja dipertahankan.
        .replaceAll(/style="fill:#EEEEEE;/gi, 'class="contrib-0" style="')
    );
  } catch {
    return null;
  }
}

/**
 * Jumlah kontribusi setahun terakhir.
 *
 * Hanya GraphQL API yang menyediakan angka ini. Atribut `data-score` pada
 * ghchart yang dipakai kode sebelumnya ternyata level intensitas 0–4, bukan
 * jumlah — menjumlahkannya menghasilkan angka yang keliru, jadi sumber itu
 * ditinggalkan.
 *
 * Perlu GITHUB_TOKEN. Tanpa token, fungsi ini mengembalikan 0 dan bagian
 * keterangan otomatis memakai kalimat tanpa angka.
 */
async function getTotalContributions(username: string): Promise<number> {
  const token = process.env.GITHUB_TOKEN;
  if (!token) return 0;

  try {
    const res = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        "User-Agent": "portfolio-website",
      },
      body: JSON.stringify({
        query: `query($login:String!){user(login:$login){contributionsCollection{contributionCalendar{totalContributions}}}}`,
        variables: { login: username },
      }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (!res.ok) return 0;

    const json = await res.json();
    const total =
      json?.data?.user?.contributionsCollection?.contributionCalendar
        ?.totalContributions;
    return typeof total === "number" ? total : 0;
  } catch {
    return 0;
  }
}

export async function GitHubActivity() {
  const username = site.githubUsername;

  const [data, snakeSvg, fallbackSvg, totalContributions] = await Promise.all([
    getGitHubData(),
    getSnakeSvg(),
    getFallbackChart(username),
    getTotalContributions(username),
  ]);

  return (
    <GitHubSection
      data={data}
      chartData={{
        snakeSvg,
        fallbackSvg,
        totalContributions,
      }}
    />
  );
}
