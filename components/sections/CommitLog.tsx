"use client";
import { motion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { experience, site } from "@/config/site";
import { Disclosure } from "@/components/ui/Disclosure";
import { Placeholder } from "@/components/ui/Placeholder";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";

function Node({ at, progress, reduce, head }: { at: number; progress: MotionValue<number>; reduce: boolean; head?: boolean }) {
  const lit = useTransform(progress, [at - 0.12, at], [0, 1]);
  const scale = useTransform(lit, [0, 1], [0.4, 1]);
  return (
    <>
      <span aria-hidden="true" className="absolute -left-[41px] top-1.5 size-3.5 rounded-full border border-line bg-ink" />
      {head && <span aria-hidden="true" className="status-ping absolute -left-[41px] top-1.5 size-3.5 rounded-full bg-lime/60" />}
      <motion.span
        aria-hidden="true"
        style={reduce ? undefined : { opacity: lit, scale }}
        className="absolute -left-[41px] top-1.5 size-3.5 rounded-full bg-lime shadow-[0_0_14px_2px_rgba(163,255,107,0.45)]"
      />
    </>
  );
}

/** Git-log style timeline: the graph line draws on scroll and each commit node lights as it is reached. */
export function CommitLog() {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotionSafe();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });
  const job = experience[0];

  return (
    <ol ref={ref} className="relative ml-3 space-y-14 border-l border-line pl-9">
      <motion.span aria-hidden="true" style={{ scaleY: reduce ? 1 : p }} className="absolute -left-px top-0 h-full w-px origin-top bg-lime" />

      <li className="relative">
        <Node at={0.25} progress={p} reduce={reduce} head />
        <p className="font-mono text-xs">
          <span className="text-lime">HEAD</span> <span className="text-dim">→</span> <span className="text-cyan">main</span>
        </p>
        <h3 className="mt-1 text-xl font-medium">{site.status}</h3>
        <p className="mt-1 font-mono text-xs text-dim">{site.role}</p>
      </li>

      <li className="relative">
        <Node at={0.75} progress={p} reduce={reduce} />
        <p className="font-mono text-xs text-dim">commit · internship</p>
        <h3 className="mt-1 text-xl font-medium">{job.role}</h3>
        <p className="mt-1 font-mono text-sm text-cyan">{job.org}</p>
        <p className="mt-1 font-mono text-xs text-dim">duration: {job.duration}</p>
        <div className="mt-5 space-y-4">
          <Disclosure label="responsibilities">
            {job.responsibilities !== "PLACEHOLDER" ? (
              <ul className="list-disc space-y-1 pl-5 text-sm">{job.responsibilities.map((r) => <li key={r}>{r}</li>)}</ul>
            ) : (
              <Placeholder>add real internship responsibilities to experience[0].responsibilities in config/site.ts</Placeholder>
            )}
          </Disclosure>
          <Disclosure label="technologies">
            {job.technologies !== "PLACEHOLDER" ? (
              <ul className="flex flex-wrap gap-1.5">
                {job.technologies.map((t) => <li key={t} className="border border-line px-2 py-0.5 font-mono text-[11px] text-cyan">{t}</li>)}
              </ul>
            ) : (
              <Placeholder>add the technologies you used to experience[0].technologies in config/site.ts</Placeholder>
            )}
          </Disclosure>
        </div>
      </li>
    </ol>
  );
}
