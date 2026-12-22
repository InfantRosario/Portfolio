"use client";
import { motion, type Variants } from "motion/react";
import { education } from "@/config/site";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CgpaCount } from "./CgpaCount";

type Tok = [string, "p" | "prop" | "str" | "num"];
const tone = { p: "text-dim", prop: "text-cyan", str: "text-lime", num: "text-violet" } as const;
const lines: Tok[][] = [
  [["{", "p"]],
  [['  "degree"', "prop"], [": ", "p"], [`"${education.degree}"`, "str"], [",", "p"]],
  [['  "college"', "prop"], [": ", "p"], [`"${education.college}"`, "str"], [",", "p"]],
  [['  "cgpa"', "prop"], [": ", "p"], [education.cgpa, "num"], [",", "p"]],
  [['  "cgpaNote"', "prop"], [": ", "p"], [`"${education.cgpaNote}"`, "str"]],
  [["}", "p"]],
];
const list: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.09 } } };
const row: Variants = { hidden: { opacity: 0, x: -8 }, show: { opacity: 1, x: 0, transition: { duration: 0.25 } } };

export function Education() {
  return (
    <section id="education" aria-labelledby="education-h" className="border-b border-line px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeader id="education" file="education.json" title="Education" />
        <div className="mt-12 grid items-start gap-10 lg:grid-cols-12">
          <div className="border border-line bg-panel font-mono text-sm lg:col-span-7">
            <div className="flex items-center gap-2 border-b border-line px-3 py-2 text-xs text-dim">
              <span aria-hidden="true" className="flex gap-1.5">
                <i className="size-2 rounded-full bg-line" /><i className="size-2 rounded-full bg-line" /><i className="size-2 rounded-full bg-line" />
              </span>
              <span>education.json</span>
            </div>
            <motion.div
              variants={list} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.5 }}
              className="overflow-x-auto py-3 leading-6"
            >
              {lines.map((l, i) => (
                <motion.div key={i} variants={row} className="flex">
                  <span aria-hidden="true" className="w-10 shrink-0 select-none pr-3 text-right text-dim/60">{i + 1}</span>
                  <code className="whitespace-pre-wrap break-words">
                    {l.map(([t, c], j) => <span key={j} className={tone[c]}>{t}</span>)}
                  </code>
                </motion.div>
              ))}
            </motion.div>
          </div>
          <div className="lg:col-span-4 lg:col-start-9 lg:pt-6">
            <p className="font-mono text-xs text-dim">// cgpa</p>
            <p className="mt-2 text-8xl font-semibold leading-none tracking-tight text-lime sm:text-9xl">
              <CgpaCount value={Number(education.cgpa)} digits={education.cgpa.split(".")[1]?.length ?? 0} />
            </p>
            <p className="mt-4 max-w-[34ch] font-mono text-xs text-dim">{education.cgpaNote}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
