"use client";
import { File, Folder, Star, GitFork } from "lucide-react";
import { motion, type Variants } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { GithubData } from "@/lib/github";

type Entry = { name: string; type: string; url: string };
type Tree = { status: "loading" } | { status: "ok"; entries: Entry[] } | { status: "error" };

const list: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.04 } } };
const row: Variants = { hidden: { opacity: 0, x: -8 }, show: { opacity: 1, x: 0, transition: { duration: 0.2 } } };

/** Repo list on the left; the selected repo's real top-level files load on the right (fetched from GitHub's public API). */
export function GithubExplorer({ data, user }: { data: GithubData; user: string }) {
  const [sel, setSel] = useState(0);
  const [tree, setTree] = useState<Tree>({ status: "loading" });
  const cache = useRef(new Map<string, Entry[]>());
  const repo = data.repos[sel];

  useEffect(() => {
    const hit = cache.current.get(repo.name);
    if (hit) { setTree({ status: "ok", entries: hit }); return; }
    setTree({ status: "loading" });
    const ac = new AbortController();
    fetch(`https://api.github.com/repos/${user}/${repo.name}/contents`, {
      signal: ac.signal,
      headers: { Accept: "application/vnd.github+json" },
    })
      .then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.json() as Promise<unknown>; })
      .then((j) => {
        if (!Array.isArray(j)) throw new Error("shape");
        const entries = (j as { name: string; type: string; html_url: string }[])
          .map((e) => ({ name: e.name, type: e.type, url: e.html_url }))
          .sort((a, b) => (a.type === b.type ? a.name.localeCompare(b.name) : a.type === "dir" ? -1 : 1));
        cache.current.set(repo.name, entries);
        setTree({ status: "ok", entries });
      })
      .catch((e: unknown) => { if ((e as Error).name !== "AbortError") setTree({ status: "error" }); });
    return () => ac.abort();
  }, [repo.name, user]);

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <ul className="space-y-2 lg:col-span-5" aria-label="Repositories">
        {data.repos.map((r, i) => (
          <li key={r.name}>
            <button
              type="button"
              aria-current={i === sel ? "true" : undefined}
              onClick={() => setSel(i)}
              className={`w-full border p-4 text-left transition-[border-color,background-color,transform] duration-150 motion-safe:hover:translate-x-1 ${
                i === sel ? "border-lime/60 bg-panel" : "border-line hover:border-lime/30"
              }`}
            >
              <span className="flex items-center gap-2 font-mono text-sm">
                <Folder aria-hidden="true" className={`size-4 ${i === sel ? "text-lime" : "text-dim"}`} />
                <span className="truncate">{r.name}</span>
                {r.featured && <span className="ml-auto shrink-0 border border-line px-1.5 text-[10px] text-lime">pinned</span>}
              </span>
              <span className="mt-1.5 line-clamp-2 block text-xs leading-relaxed text-dim">{r.description ?? "No description."}</span>
            </button>
          </li>
        ))}
      </ul>

      <div className="border border-line bg-panel lg:col-span-7">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-b border-line px-4 py-3 font-mono text-xs">
          <span className="text-lime">~/{user}/{repo.name}</span>
          {repo.language && <span className="text-cyan">{repo.language}</span>}
          {data.live && (
            <>
              <span className="inline-flex items-center gap-1 text-dim"><Star aria-hidden="true" className="size-3" />{repo.stars}<span className="sr-only"> stars</span></span>
              <span className="inline-flex items-center gap-1 text-dim"><GitFork aria-hidden="true" className="size-3" />{repo.forks}<span className="sr-only"> forks</span></span>
            </>
          )}
          {repo.updated && <span className="text-dim">updated {repo.updated}</span>}
        </div>
        {repo.topics.length > 0 && (
          <ul className="flex flex-wrap gap-1.5 border-b border-line px-4 py-3" aria-label="Topics">
            {repo.topics.map((t) => <li key={t} className="border border-line px-2 py-0.5 font-mono text-[11px] text-cyan">{t}</li>)}
          </ul>
        )}
        <div className="min-h-48 p-4" aria-live="polite">
          {tree.status === "loading" && <p className="font-mono text-xs text-dim">loading files<span className="caret">_</span></p>}
          {tree.status === "error" && (
            <p className="font-mono text-xs text-dim">
              Couldn&apos;t load the file list (GitHub may be rate-limiting or unreachable). Open it directly on GitHub below.
            </p>
          )}
          {tree.status === "ok" && (
            <motion.ul key={repo.name} variants={list} initial="hidden" animate="show" className="space-y-0.5 font-mono text-sm">
              {tree.entries.map((e) => (
                <motion.li key={e.name} variants={row}>
                  <a href={e.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-2 py-1 transition-colors hover:bg-ink hover:text-lime">
                    {e.type === "dir" ? <Folder aria-hidden="true" className="size-4 text-lime" /> : <File aria-hidden="true" className="size-4 text-dim" />}
                    {e.name}
                    <span className="sr-only"> (opens on GitHub in a new tab)</span>
                  </a>
                </motion.li>
              ))}
            </motion.ul>
          )}
        </div>
        <div className="border-t border-line px-4 py-3">
          <a href={repo.url} target="_blank" rel="noopener noreferrer" className="font-mono text-xs text-lime underline-offset-4 hover:underline">
            open on github ↗<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </div>
  );
}
