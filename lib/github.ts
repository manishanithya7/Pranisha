import { site } from "@/data/site";

export type FeaturedRepo = {
  name: string;
  fullName: string;
  htmlUrl: string;
  description: string | null;
  homepage: string | null;
  language: string | null;
  updatedAt: string | null;
  isFork: boolean;
  number: string;
  focus: string;
  role: string;
  problem: string;
  approach: string;
  result: string;
};

type GitHubRepoResponse = {
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  homepage: string | null;
  language: string | null;
  updated_at: string;
  fork: boolean;
};

const fallbackByName: Record<string, Partial<GitHubRepoResponse>> = {
  Pranisha: { description: null, language: null, fork: false },
  Manisha_portfolio: { description: null, language: null, fork: false },
  "mini-project---c-programming": { description: null, language: "C", fork: false },
  flask: { description: null, language: null, fork: false },
  "Manisha-Demo": { description: null, language: null, fork: false },
  "New-Folder": { description: null, language: null, fork: false },
};

export async function getFeaturedRepos(): Promise<FeaturedRepo[]> {
  let repos: GitHubRepoResponse[] = [];
  try {
    const response = await fetch(site.github.apiUrl, {
      headers: { Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" },
      cache: "force-cache",
    });
    if (!response.ok) throw new Error(`GitHub API returned ${response.status}`);
    repos = (await response.json()) as GitHubRepoResponse[];
  } catch {
    // The static site remains buildable if GitHub is unavailable or its anonymous rate limit is reached.
  }

  const byName = new Map(repos.map((repo) => [repo.name.toLowerCase(), repo]));
  return site.projects.featured.map((p) => {
    const repo = byName.get(p.name.toLowerCase());
    const fallback = fallbackByName[p.name] ?? {};
    return {
      name: p.name,
      fullName: repo?.full_name ?? `${site.github.username}/${p.name}`,
      htmlUrl: repo?.html_url ?? `${site.github.profileUrl}/${encodeURIComponent(p.name)}`,
      description: repo?.description ?? fallback.description ?? null,
      homepage: repo?.homepage ?? null,
      language: repo?.language ?? fallback.language ?? null,
      updatedAt: repo?.updated_at ?? null,
      isFork: repo?.fork ?? fallback.fork ?? false,
      number: p.number,
      focus: p.focus,
      role: p.role,
      problem: p.problem,
      approach: p.approach,
      result: p.result,
    };
  });
}
