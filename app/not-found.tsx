import type { Metadata } from "next";
import Link from "next/link";
import { sections } from "@/config/site";

export const metadata: Metadata = { title: "404: file not found", robots: { index: false } };

const lines = [
  { t: "$ cd /requested/page", c: "text-fg" },
  { t: "bash: cd: /requested/page: No such file or directory", c: "text-[#ff7a7a]" },
  { t: "$ echo $?", c: "text-fg" },
  { t: "404", c: "text-lime" },
];

export default function NotFound() {
  return (
    <main id="main" className="flex min-h-dvh items-center px-6 py-16">
      <div className="mx-auto w-full max-w-2xl border border-line bg-panel font-mono text-sm">
        <div className="flex items-center gap-2 border-b border-line px-3 py-2 text-xs text-dim">
          <span aria-hidden="true" className="flex gap-1.5">
            <i className="size-2 rounded-full bg-line" /><i className="size-2 rounded-full bg-line" /><i className="size-2 rounded-full bg-line" />
          </span>
          <span>error.log</span>
        </div>
        <div className="p-5 leading-7">
          <h1 className="sr-only">404: page not found</h1>
          {lines.map((l, i) => (
            <p key={l.t} className={`line-in ${l.c}`} style={{ animationDelay: `${i * 0.25}s` }}>{l.t}</p>
          ))}
          <p className="line-in mt-4 text-dim" style={{ animationDelay: "1.1s" }}>$ ls ~</p>
          <ul className="line-in mt-1 flex flex-wrap gap-x-5 gap-y-1" style={{ animationDelay: "1.35s" }}>
            {sections.filter((s) => s.nav).map((s) => (
              <li key={s.id}><Link href={`/#${s.id}`} className="text-cyan underline-offset-4 hover:underline">{s.id}</Link></li>
            ))}
          </ul>
          <p className="line-in mt-6" style={{ animationDelay: "1.6s" }}>
            <Link href="/" className="inline-block border border-lime bg-lime px-3 py-2 text-ink transition-transform motion-safe:hover:-translate-y-0.5">cd ~</Link>
          </p>
        </div>
      </div>
    </main>
  );
}
