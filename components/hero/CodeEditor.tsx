"use client";
import { useEffect, useState } from "react";
import { site } from "@/config/site";
import { onBooted, prefersReducedMotion } from "@/lib/boot";

type Tok = [text: string, cls: "kw" | "id" | "prop" | "str" | "p"];
const CODE: Tok[][] = [
  [["const ", "kw"], ["developer ", "id"], ["= {", "p"]],
  [["  name", "prop"], [": ", "p"], [`"${site.name}"`, "str"], [",", "p"]],
  [["  role", "prop"], [": ", "p"], [`"${site.role}"`, "str"], [",", "p"]],
  [["  passion", "prop"], [": [", "p"], ['"Backend"', "str"], [", ", "p"], ['"AI"', "str"], [", ", "p"], ['"Building"', "str"], ["],", "p"]],
  [["  status", "prop"], [": ", "p"], [`"${site.status}"`, "str"]],
  [["};", "p"]],
];
const cls = { kw: "text-violet", id: "text-fg", prop: "text-cyan", str: "text-lime", p: "text-dim" } as const;
const lineLen = CODE.map((l) => l.reduce((n, [t]) => n + t.length, 0));
const TOTAL = lineLen.reduce((a, b) => a + b, 0) + CODE.length - 1;
const BREAKS = new Set(lineLen.map((_, i) => lineLen.slice(0, i + 1).reduce((a, b) => a + b, 0) + i));
const PLAIN = CODE.map((l) => l.map(([t]) => t).join("")).join("\n");

export function CodeEditor() {
  const [count, setCount] = useState(0);
  const done = count >= TOTAL;

  useEffect(() => {
    if (prefersReducedMotion()) { setCount(TOTAL); return; }
    let t: ReturnType<typeof setTimeout>;
    let c = 0;
    const step = () => {
      c++;
      setCount(c);
      if (c < TOTAL) t = setTimeout(step, 18 + Math.random() * 34 + (BREAKS.has(c) ? 160 : 0));
    };
    const off = onBooted(() => { t = setTimeout(step, 300); });
    return () => { off(); clearTimeout(t); };
  }, []);

  let remaining = count;
  const rows: { n: number; toks: Tok[] }[] = [];
  for (let i = 0; i < CODE.length && remaining > 0; i++) {
    let left = Math.min(remaining, lineLen[i]);
    const toks: Tok[] = [];
    for (const [t, c] of CODE[i]) {
      if (left <= 0) break;
      toks.push([t.slice(0, left), c]);
      left -= t.length;
    }
    rows.push({ n: i + 1, toks });
    remaining -= lineLen[i] + 1;
  }
  if (rows.length === 0) rows.push({ n: 1, toks: [] });

  return (
    <div data-typing={done ? "done" : "typing"} className="border border-line bg-panel font-mono text-[13px] sm:text-sm">
      <div className="flex items-center gap-2 border-b border-line px-3 py-2 text-xs text-dim">
        <span aria-hidden="true" className="flex gap-1.5">
          <i className="size-2 rounded-full bg-line" /><i className="size-2 rounded-full bg-line" /><i className="size-2 rounded-full bg-line" />
        </span>
        <span>developer.ts</span>
      </div>
      <pre className="sr-only">{PLAIN}</pre>
      <div aria-hidden="true" className="min-h-[9.5rem] overflow-x-auto py-3 leading-6">
        {rows.map((r, i) => (
          <div key={r.n} className="flex">
            <span className="w-10 shrink-0 select-none pr-3 text-right text-dim/60">{r.n}</span>
            <code className="whitespace-pre">
              {r.toks.map(([t, c], j) => <span key={j} className={cls[c]}>{t}</span>)}
              {i === rows.length - 1 && <span className="caret ml-px inline-block h-[1.1em] w-[0.55ch] translate-y-[0.2em] bg-lime" />}
            </code>
          </div>
        ))}
      </div>
    </div>
  );
}
