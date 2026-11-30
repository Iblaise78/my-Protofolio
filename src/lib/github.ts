import "server-only";
import type { GithubRepo } from "@/types";
import { site } from "@/data/site";
import { fallbackRepos, featuredRepoNames, repoDescriptionOverrides } from "@/data/github";

const API = "https://api.github.com";
const REVALIDATE_SECONDS = 60 * 60 * 6; // 6 hours

interface ApiRepo {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  stargazers_count: number;
  language: string | null;
  fork: boolean;
  archived: boolean;
  pushed_at: string;
  languages_url: string;
}

function headers(): HeadersInit {
  const h: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "portfolio-site",
  };
  const token = process.env.GITHUB_TOKEN;
  if (token) h.Authorization = `Bearer ${token}`;
  return h;
}

async function getJson<T>(url: string): Promise<T> {
  const res = await fetch(url, {
    headers: headers(),
    next: { revalidate: REVALIDATE_SECONDS },
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`GitHub API ${res.status} for ${url}`);
  return (await res.json()) as T;
}

async function languagesFor(repo: ApiRepo): Promise<string[]> {
  try {
    const langs = await getJson<Record<string, number>>(repo.languages_url);
    const sorted = Object.entries(langs)
      .sort((a, b) => b[1] - a[1])
      .map(([name]) => name);
    return sorted.length ? sorted.slice(0, 4) : repo.language ? [repo.language] : [];
  } catch {
    return repo.language ? [repo.language] : [];
  }
}

export interface GithubResult {
  repos: GithubRepo[];
  source: "live" | "fallback";
}

/** Fetches selected public repos server-side. Never throws, and falls back to the curated list. */
export async function getGithubRepos(limit = 6): Promise<GithubResult> {
  try {
    const all = await getJson<ApiRepo[]>(
      `${API}/users/${site.social.githubUsername}/repos?per_page=100&sort=pushed`,
    );
    const candidates = all.filter((r) => !r.fork && !r.archived);

    let selected: ApiRepo[];
    if (featuredRepoNames.length) {
      selected = featuredRepoNames
        .map((n) => candidates.find((r) => r.name.toLowerCase() === n.toLowerCase()))
        .filter((r): r is ApiRepo => Boolean(r));
    } else {
      selected = candidates;
    }
    selected = selected.slice(0, limit);
    if (!selected.length) return { repos: fallbackRepos, source: "fallback" };

    const repos = await Promise.all(
      selected.map(async (r) => ({
        name: r.name,
        description: repoDescriptionOverrides[r.name] ?? r.description,
        url: r.html_url,
        homepage: r.homepage && !r.homepage.includes("github.com") ? r.homepage : null,
        stars: r.stargazers_count,
        languages: await languagesFor(r),
        updatedAt: r.pushed_at,
      })),
    );
    return { repos, source: "live" };
  } catch {
    return { repos: fallbackRepos, source: "fallback" };
  }
}
