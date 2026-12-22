import { links, projects } from "@/config/site";

export const githubUser = links.github.split("/").filter(Boolean).pop() as string;

export type Repo = {
  name: string;
  description: string | null;
  language: string | null;
  topics: string[];
  stars: number;
  forks: number;
  updated: string | null; // ISO date (YYYY-MM-DD)
  url: string;
  featured: boolean;
};
export type Profile = { bio: string | null; repos: number; followers: number };
export type GithubData = { live: boolean; profile: Profile | null; repos: Repo[] };

const lastSegment = (u: string) => u.split("/").filter(Boolean).pop() as string;
const featuredUrls = projects.map((p) => p.github).filter((g) => g !== "PLACEHOLDER" && g !== "PRIVATE");
const featuredNames = featuredUrls.map((u) => lastSegment(u).toLowerCase());

/** Used when GitHub is unreachable: only repositories you listed yourself in config, with no invented metadata. */
function fallback(): GithubData {
  const repos = projects
    .filter((p) => p.github !== "PLACEHOLDER" && p.github !== "PRIVATE")
    .map<Repo>((p) => ({
      name: lastSegment(p.github), description: p.description, language: null, topics: [],
      stars: 0, forks: 0, updated: null, url: p.github, featured: true,
    }));
  return { live: false, profile: null, repos };
}

type ApiRepo = {
  name: string; description: string | null; language: string | null; topics?: string[];
  stargazers_count: number; forks_count: number; pushed_at: string | null; html_url: string; fork: boolean;
};

export async function getGithub(): Promise<GithubData> {
  const headers: Record<string, string> = { Accept: "application/vnd.github+json" };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`; // optional, server-only
  const opts = { headers, next: { revalidate: 3600 }, signal: AbortSignal.timeout(8000) };
  try {
    const [r, u] = await Promise.all([
      fetch(`https://api.github.com/users/${githubUser}/repos?per_page=100&sort=pushed`, opts),
      fetch(`https://api.github.com/users/${githubUser}`, opts),
    ]);
    if (!r.ok) return fallback();
    const raw = (await r.json()) as ApiRepo[];
    const repos = raw
      .filter((x) => !x.fork)
      .map<Repo>((x) => ({
        name: x.name, description: x.description, language: x.language, topics: x.topics ?? [],
        stars: x.stargazers_count, forks: x.forks_count, updated: x.pushed_at ? x.pushed_at.slice(0, 10) : null,
        url: x.html_url, featured: featuredNames.includes(x.name.toLowerCase()),
      }))
      .sort((a, b) => {
        const fa = featuredNames.indexOf(a.name.toLowerCase());
        const fb = featuredNames.indexOf(b.name.toLowerCase());
        if (a.featured !== b.featured) return a.featured ? -1 : 1;
        if (a.featured && b.featured) return fa - fb;
        return (b.updated ?? "").localeCompare(a.updated ?? "");
      });
    if (!repos.length) return fallback();
    let profile: Profile | null = null;
    if (u.ok) {
      const j = (await u.json()) as { bio: string | null; public_repos: number; followers: number };
      profile = { bio: j.bio, repos: j.public_repos, followers: j.followers };
    }
    return { live: true, profile, repos };
  } catch {
    return fallback();
  }
}
