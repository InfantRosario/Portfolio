"use client";
import { BrainCircuit, Code, Database, LayoutTemplate, Server, Wrench, type LucideIcon } from "lucide-react";
import { motion, type Variants } from "motion/react";
import { useState } from "react";
import { skills } from "@/config/site";
import { SectionHeader } from "@/components/ui/SectionHeader";

const meta: Record<string, { icon: LucideIcon; tone: string; span: string }> = {
  programming: { icon: Code, tone: "text-lime", span: "lg:col-span-2" },
  frontend: { icon: LayoutTemplate, tone: "text-cyan", span: "lg:col-span-4" },
  backend: { icon: Server, tone: "text-violet", span: "lg:col-span-3" },
  database: { icon: Database, tone: "text-cyan", span: "lg:col-span-3" },
  "ai / ml": { icon: BrainCircuit, tone: "text-lime", span: "lg:col-span-4" },
  tools: { icon: Wrench, tone: "text-violet", span: "lg:col-span-2" },
};

const list: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.05 } } };
const tag: Variants = {
  hidden: { opacity: 0, y: 8, scale: 0.96 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.3 } },
};

export function Skills() {
  const [hot, setHot] = useState<string | null>(null);
  const entries = Object.entries(skills);
  return (
    <section id="skills" aria-labelledby="skills-h" className="border-b border-line px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeader id="skills" file="skills.json" title="Tech stack" />
        <div className="mt-12 grid gap-4 lg:grid-cols-6" onPointerLeave={() => setHot(null)}>
          {entries.map(([name, items], idx) => {
            const m = meta[name];
            const Icon = m.icon;
            return (
              <article
                key={name}
                onPointerEnter={() => setHot(name)}
                className={`border border-line bg-panel p-5 transition-[opacity,border-color,box-shadow] duration-200 hover:border-lime/50 hover:shadow-[0_0_24px_-6px_rgba(163,255,107,0.35)] ${
                  hot && hot !== name ? "opacity-50" : "opacity-100"
                } ${m.span}`}
              >
                <h3 className="flex items-center gap-2 font-mono text-sm">
                  <Icon aria-hidden="true" className={`size-4 ${m.tone}`} />
                  <span className="text-cyan">&quot;{name}&quot;</span>
                  <span className="text-dim">: [</span>
                </h3>
                <motion.ul
                  variants={list}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.4 }}
                  className="mt-4 flex flex-wrap gap-2 pl-5"
                >
                  {items.map((t) => (
                    <motion.li
                      key={t}
                      variants={tag}
                      whileHover={{ y: -3 }}
                      className="border border-line px-2.5 py-1 font-mono text-xs transition-colors duration-150 hover:border-lime hover:text-lime"
                    >
                      {t}
                    </motion.li>
                  ))}
                </motion.ul>
                <p className="mt-4 font-mono text-sm text-dim">]{idx < entries.length - 1 ? "," : ""}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
