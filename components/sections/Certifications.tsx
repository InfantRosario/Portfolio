"use client";
import { Award, Code, GraduationCap, Heart, Keyboard, Palette, type LucideIcon } from "lucide-react";
import { motion } from "motion/react";
import { certifications } from "@/config/site";
import { Disclosure } from "@/components/ui/Disclosure";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";

const icons: Record<string, LucideIcon> = { training: Code, workshops: GraduationCap, figma: Palette, typewriting: Keyboard, outreach: Heart, other: Award };
const spans = ["lg:col-span-4", "lg:col-span-4 lg:mt-10", "lg:col-span-4 lg:mt-20", "lg:col-span-6", "lg:col-span-6 lg:mt-10"];

export function Certifications() {
  const reduce = useReducedMotionSafe();
  return (
    <section id="certifications" aria-labelledby="certifications-h" className="border-b border-line px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeader id="certifications" file="certs/" title="Certifications & achievements" />
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-12">
          {certifications.map((c, i) => {
            const Icon = icons[c.id] ?? Award;
            const set = c.title !== "PLACEHOLDER";
            return (
              <motion.div
                key={c.id}
                className={spans[i % spans.length]}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: reduce ? 0 : 0.5, delay: reduce ? 0 : (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <article className="border border-line bg-panel p-5 transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-1 hover:border-lime/50 hover:shadow-[0_0_24px_-8px_rgba(163,255,107,0.4)] motion-reduce:hover:translate-y-0">
                  <div className="flex items-start gap-3">
                    <Icon aria-hidden="true" className="mt-1 size-5 shrink-0 text-lime" />
                    <div className="min-w-0">
                      <h3 className="text-lg font-medium">{c.category}</h3>
                      <p className="mt-1 font-mono text-xs text-dim">{set ? c.title : "// title: placeholder"}</p>
                    </div>
                  </div>
                  <div className="mt-4">
                    <Disclosure label="details">
                      <dl className="space-y-1.5 font-mono text-xs">
                        {([["issuer", c.issuer], ["year", c.year]] as const).map(([k, v]) => (
                          <div key={k} className="flex gap-3">
                            <dt className="w-14 shrink-0 text-cyan">{k}:</dt>
                            <dd className={v === "PLACEHOLDER" ? "text-dim" : ""}>{v === "PLACEHOLDER" ? "placeholder" : v}</dd>
                          </div>
                        ))}
                        <div className="flex gap-3">
                          <dt className="w-14 shrink-0 text-cyan">link:</dt>
                          <dd>
                            {c.url !== "PLACEHOLDER" ? (
                              <a href={c.url} target="_blank" rel="noopener noreferrer" className="text-lime underline underline-offset-2">
                                view credential<span className="sr-only"> (opens in a new tab)</span>
                              </a>
                            ) : (
                              <span className="text-dim">placeholder</span>
                            )}
                          </dd>
                        </div>
                      </dl>
                    </Disclosure>
                  </div>
                </article>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
