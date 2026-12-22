"use client";
import { motion } from "motion/react";

/** Shared heading: the title slides up out of a mask once, when it first scrolls into view. */
export function SectionHeader({ id, file, title }: { id: string; file: string; title: string }) {
  return (
    <header>
      <p className="font-mono text-xs text-dim">// {file}</p>
      <h2 id={`${id}-h`} className="mt-3 overflow-hidden pb-2 text-4xl font-semibold tracking-tight sm:text-6xl">
        <motion.span
          className="block"
          initial={{ y: "105%" }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {title}
        </motion.span>
      </h2>
    </header>
  );
}
