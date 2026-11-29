import { GitHubSection } from "@/components/github/github-section";
import { site } from "@/data/site";
import { getGitHubData } from "@/lib/github";

async function getContributionChartData(username: string) {
  try {
    const res = await fetch(`https://ghchart.rshah.org/216e39/${username}`, {
      signal: AbortSignal.timeout(6000),
      next: { revalidate: 3600 },
    });
    if (!res.ok) return { svg: null, totalContributions: 0 };
    const svg = await res.text();
    const counts = [...svg.matchAll(/data-count="(\d+)"/g)];

    return {
      svg: svg
        .replaceAll(/<rect\s/g, '<rect rx="5" ry="5" ')
        .replaceAll(
          /fill="#(?:0b0b0b|000000|161b22|ebedf0|ffffff)"/gi,
          'class="contrib-0"',
        )
        .replaceAll(/fill="#767676"/gi, 'class="contrib-text"'),
      totalContributions: counts.reduce((sum, count) => sum + Number(count[1]), 0),
    };
  } catch {
    return { svg: null, totalContributions: 0 };
  }
}

export async function GitHubActivity() {
  const [data, chartData] = await Promise.all([
    getGitHubData(),
    getContributionChartData(site.githubUsername),
  ]);
  return <GitHubSection data={data} chartData={chartData} />;
}
