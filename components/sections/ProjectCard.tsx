"use client";
import { motion, useMotionValue, useSpring } from "motion/react";
import type { Project } from "@/config/site";
import { prefersReducedMotion } from "@/lib/boot";
import { ProjectPreview } from "./ProjectPreview";

type Props = {
  p: Project;
  index: number;
  span: string;
  reduce: boolean;
  onOpen: (index: number, opener: HTMLElement) => void;
};

/** Card: rises into view once on scroll, tilts toward the mouse, zooms its preview, and reveals the stack on hover/focus (always shown on touch). */
export function ProjectCard({ p, index, span, reduce, onOpen }: Props) {
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const tx = useSpring(rx, { stiffness: 170, damping: 20 });
  const ty = useSpring(ry, { stiffness: 170, damping: 20 });

  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse" || prefersReducedMotion()) return;
    const r = e.currentTarget.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 6);
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 6);
  }
  const reset = () => { rx.set(0); ry.set(0); };

  return (
    <motion.div
      className={span}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: reduce ? 0 : 0.6, delay: reduce ? 0 : (index % 2) * 0.1, ease: [0.22, 1, 0.36, 1] }}
    >
      <div style={{ perspective: 900 }} onPointerMove={onMove} onPointerLeave={reset}>
        <motion.article
          style={{ rotateX: tx, rotateY: ty }}
          className="group relative border border-line bg-panel transition-[border-color,box-shadow] duration-200 hover:border-lime/50 hover:shadow-[0_0_28px_-8px_rgba(163,255,107,0.4)] has-[:focus-visible]:border-lime/60"
        >
          <ProjectPreview p={p} sizes="(min-width: 1024px) 55vw, 92vw" />
          <div className="p-5">
            <h3 className="text-2xl font-semibold tracking-tight">{p.name}</h3>
            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-dim">{p.description}</p>
            <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-300 ease-out group-focus-within:grid-rows-[1fr] group-hover:grid-rows-[1fr] [@media(hover:none)]:grid-rows-[1fr]">
              <div className="overflow-hidden">
                <ul className="flex flex-wrap gap-1.5 pt-3" aria-label="Technologies">
                  {p.stack.map((t) => (
                    <li key={t} className="border border-line px-2 py-0.5 font-mono text-[11px] text-cyan">{t}</li>
                  ))}
                </ul>
              </div>
            </div>
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={(e) => { reset(); onOpen(index, e.currentTarget); }}
              className="mt-4 font-mono text-sm text-lime transition-transform duration-150 after:absolute after:inset-0 after:content-[''] focus-visible:outline-none group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0"
            >
              <span aria-hidden="true">$ </span>open {p.file}
              <span className="sr-only"> project: {p.name}</span>
            </button>
          </div>
        </motion.article>
      </div>
    </motion.div>
  );
}
