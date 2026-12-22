import { SectionHeader } from "@/components/ui/SectionHeader";
import { getGithub, githubUser } from "@/lib/github";
import { links } from "@/config/site";
import { GithubExplorer } from "./GithubExplorer";

/** Server component: repository data is fetched on the server (cached 1h) so the page ships with it. */
export async function GitHub() {
  const data = await getGithub();
  return (
    <section id="github" aria-labelledby="github-h" className="border-b border-line px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeader id="github" file="github/" title="GitHub" />
        <div className="mt-8 font-mono text-sm">
          <p>
            <span className="text-lime">$</span> gh repo list{" "}
            <a href={links.github} target="_blank" rel="noopener noreferrer" className="text-cyan underline-offset-4 hover:underline">
              {githubUser}<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </p>
          {data.profile && (
            <p className="mt-2 text-xs text-dim">
              {data.profile.bio ? `${data.profile.bio} · ` : ""}{data.profile.repos} public repositories · {data.profile.followers} followers
            </p>
          )}
          {!data.live && (
            <p className="mt-2 text-xs text-dim">// live data unavailable right now: showing the repositories listed in site config</p>
          )}
        </div>
        <div className="mt-8"><GithubExplorer data={data} user={githubUser} /></div>
        <p className="mt-6 font-mono text-xs text-dim">
          // contribution graph not shown: GitHub only provides it through an authenticated API
        </p>
      </div>
    </section>
  );
}
