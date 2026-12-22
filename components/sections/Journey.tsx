"use client";
import { motion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { journey } from "@/config/site";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";

function Item({ item, at, progress, reduce }: { item: (typeof journey)[number]; at: number; progress: MotionValue<number>; reduce: boolean }) {
  const lit = useTransform(progress, [at - 0.1, at], [0, 1]);
  const scale = useTransform(lit, [0, 1], [0.4, 1]);
  const textOpacity = useTransform(lit, [0, 1], [0.45, 1]);
  return (
    <li className="relative">
      <span aria-hidden="true" className="absolute -left-[39px] top-2 size-3 rounded-full border border-line bg-ink" />
      <motion.span
        aria-hidden="true"
        style={reduce ? undefined : { opacity: lit, scale }}
        className="absolute -left-[39px] top-2 size-3 rounded-full bg-lime shadow-[0_0_14px_2px_rgba(163,255,107,0.45)]"
      />
      <motion.div style={reduce ? undefined : { opacity: textOpacity }}>
        <h4 className="text-xl font-medium">{item.title}</h4>
        <p className="mt-1 font-mono text-sm text-cyan">{item.where}</p>
        <p className="mt-1 font-mono text-xs text-dim">{item.note}</p>
      </motion.div>
    </li>
  );
}

/** A line that draws as you scroll; each node lights when the line reaches it. */
export function Journey() {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotionSafe();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });
  return (
    <ol ref={ref} className="relative ml-3 space-y-14 border-l border-line pl-8">
      <motion.span aria-hidden="true" style={{ scaleY: reduce ? 1 : p }} className="absolute -left-px top-0 h-full w-px origin-top bg-lime" />
      {journey.map((j, i) => (
        <Item key={j.id} item={j} at={(i + 0.5) / journey.length} progress={p} reduce={reduce} />
      ))}
    </ol>
  );
}
