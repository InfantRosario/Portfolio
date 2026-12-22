"use client";
import { AnimatePresence } from "motion/react";
import { useCallback, useRef, useState } from "react";
import { projects } from "@/config/site";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { ProjectCard } from "./ProjectCard";
import { ProjectDialog } from "./ProjectDialog";

// Asymmetric 12-col layout: wide/narrow alternating, second column dropped for rhythm.
const spans = ["lg:col-span-7", "lg:col-span-5 lg:mt-14", "lg:col-span-6 lg:col-start-4"];

export function Projects() {
  const [open, setOpen] = useState<number | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  const dir = useRef(1);
  const reduce = useReducedMotionSafe();

  const close = useCallback(() => {
    setOpen(null);
    opener.current?.focus();
  }, []);

  const change = useCallback((i: number) => {
    setOpen((cur) => {
      dir.current = cur !== null && i < cur ? -1 : 1;
      return i;
    });
  }, []);

  return (
    <section id="projects" aria-labelledby="projects-h" className="border-b border-line px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeader id="projects" file="projects/" title="My work" />
        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {projects.map((p, i) => (
            <ProjectCard
              key={p.id}
              p={p}
              index={i}
              span={spans[i % spans.length]}
              reduce={reduce}
              onOpen={(idx, el) => { opener.current = el; dir.current = 1; setOpen(idx); }}
            />
          ))}
        </div>
      </div>
      <AnimatePresence>
        {open !== null && <ProjectDialog key="project-dialog" index={open} direction={dir.current} onIndex={change} onClose={close} />}
      </AnimatePresence>
    </section>
  );
}
