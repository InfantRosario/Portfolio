"use client";
import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";
import { about, site } from "@/config/site";
import { prefersReducedMotion } from "@/lib/boot";

const CMD = "whoami";
const rows: [string, string][] = [
  ["NAME", site.name],
  ["ROLE", site.role],
  ["EDUCATION", about.education],
  ["COLLEGE", about.college],
  ["INTERESTS", about.interests.join(", ")],
  ["MINDSET", about.mindset],
];

/** Types `whoami` when scrolled into view, then prints each row. All text stays in the DOM for assistive tech. */
export function Whoami() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [typed, setTyped] = useState(0);
  const [shown, setShown] = useState(0);
  const done = shown >= rows.length;

  useEffect(() => {
    if (!inView) return;
    if (prefersReducedMotion()) { setTyped(CMD.length); setShown(rows.length); return; }
    const timers: ReturnType<typeof setTimeout>[] = [];
    for (let i = 0; i < CMD.length; i++) timers.push(setTimeout(() => setTyped(i + 1), 250 + i * 90));
    const base = 250 + CMD.length * 90 + 250;
    rows.forEach((_, i) => timers.push(setTimeout(() => setShown(i + 1), base + i * 180)));
    return () => timers.forEach(clearTimeout);
  }, [inView]);

  return (
    <div ref={ref} data-whoami={done ? "done" : "idle"} className="border border-line bg-panel font-mono text-sm">
      <div className="flex items-center gap-2 border-b border-line px-3 py-2 text-xs text-dim">
        <span aria-hidden="true" className="flex gap-1.5">
          <i className="size-2 rounded-full bg-line" /><i className="size-2 rounded-full bg-line" /><i className="size-2 rounded-full bg-line" />
        </span>
        <span>about.md</span>
      </div>
      <div className="p-4 leading-7 sm:p-5">
        <p>
          <span className="text-lime">$</span>{" "}
          <span aria-label={CMD}><span aria-hidden="true">{CMD.slice(0, typed)}</span></span>
          {!done && <span aria-hidden="true" className="caret ml-px inline-block h-[1.1em] w-[0.55ch] translate-y-[0.2em] bg-lime" />}
        </p>
        <dl className="mt-3">
          {rows.map(([k, v], i) => (
            <div
              key={k}
              className={`grid grid-cols-[6.5rem_1fr] gap-x-3 transition-[opacity,transform] duration-300 sm:grid-cols-[8rem_1fr] ${
                i < shown ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0"
              }`}
            >
              <dt className="text-cyan">{k}:</dt>
              <dd className="min-w-0 break-words">{v}</dd>
            </div>
          ))}
        </dl>
        <p aria-hidden="true" className="mt-3">
          <span className="text-lime">$</span>
          {done && <span className="caret ml-1 inline-block h-[1.1em] w-[0.55ch] translate-y-[0.2em] bg-lime" />}
        </p>
      </div>
    </div>
  );
}
