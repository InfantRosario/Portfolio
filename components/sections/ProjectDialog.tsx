"use client";
import { AnimatePresence, motion, type Variants } from "motion/react";
import { ExternalLink, GitBranch, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { projects, type Project } from "@/config/site";
import { ProjectPreview } from "./ProjectPreview";

const FOCUSABLE = 'a[href],button,[tabindex]:not([tabindex="-1"])';
const swap: Variants = {
  enter: (d: number) => ({ opacity: 0, x: d * 16 }),
  center: { opacity: 1, x: 0, transition: { duration: 0.24 } },
  exit: (d: number) => ({ opacity: 0, x: d * -16, transition: { duration: 0.16 } }),
};

const action = "inline-flex items-center gap-2 border px-3 py-2 font-mono text-xs transition-transform duration-150 motion-safe:hover:-translate-y-0.5";

function LinkButton({ href, icon, label, note }: { href: string; icon: React.ReactNode; label: string; note: string }) {
  if (href === "PRIVATE") {
    return (
      <span className={`${action} border-line text-dim`} title="This repository is private">
        {icon}{label} · private repository
      </span>
    );
  }
  if (href !== "PLACEHOLDER") {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={`${action} border-lime text-lime hover:bg-lime hover:text-ink`}>
        {icon}{label}<span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  return (
    <button type="button" aria-disabled="true" title={note} className={`${action} cursor-not-allowed border-dashed border-line text-dim`}>
      {icon}{label}<span className="sr-only">: {note}</span>
    </button>
  );
}

function Details({ p }: { p: Project }) {
  return (
    <div className="grid gap-8 p-5 md:grid-cols-5 md:p-6">
      <div className="md:col-span-3">
        <h3 id="project-dialog-title" className="text-3xl font-semibold tracking-tight">{p.name}</h3>
        <p className="mt-3 leading-relaxed text-dim">{p.description}</p>
        <h4 className="mt-6 font-mono text-xs text-dim">// key features</h4>
        {p.features !== "PLACEHOLDER" ? (
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
            {p.features.map((f) => <li key={f}>{f}</li>)}
          </ul>
        ) : (
          <p className="mt-2 border border-dashed border-line p-3 font-mono text-xs text-dim">
            placeholder: add real features to projects[…].features in config/site.ts
          </p>
        )}
      </div>
      <div className="md:col-span-2">
        <h4 className="font-mono text-xs text-dim">// stack</h4>
        <ul className="mt-2 flex flex-wrap gap-1.5">
          {p.stack.map((t) => <li key={t} className="border border-line px-2 py-0.5 font-mono text-[11px] text-cyan">{t}</li>)}
        </ul>
        <div className="mt-6 flex flex-wrap gap-2">
          <LinkButton href={p.github} icon={<GitBranch aria-hidden="true" className="size-3.5" />} label="GitHub" note="repository link not added yet" />
          <LinkButton href={p.demo} icon={<ExternalLink aria-hidden="true" className="size-3.5" />} label="Live demo" note="demo link not added yet" />
        </div>
      </div>
    </div>
  );
}

type Props = { index: number; direction: number; onIndex: (i: number) => void; onClose: () => void };

/** File-viewer dialog: tab per project, focus trapped, Esc closes, body scroll locked. */
export function ProjectDialog({ index, direction, onIndex, onClose }: Props) {
  const p = projects[index];
  const panel = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeBtn.current?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { e.preventDefault(); onClose(); return; }
      if (e.key !== "Tab" || !panel.current) return;
      const f = Array.from(panel.current.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [onClose]);

  function onTabKey(e: React.KeyboardEvent) {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (index + step + projects.length) % projects.length;
    onIndex(next);
    requestAnimationFrame(() => document.getElementById(`tab-${projects[next].id}`)?.focus());
  }

  return (
    <motion.div
      className="fixed inset-0 z-50 overflow-y-auto bg-ink/80 p-3 backdrop-blur-[2px] sm:p-10"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}
      onPointerDown={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <motion.div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-dialog-title"
        className="mx-auto mt-10 max-w-4xl border border-line bg-panel shadow-[0_0_60px_-20px_rgba(163,255,107,0.25)]"
        initial={{ opacity: 0, y: 24, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.98 }} transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="flex items-stretch border-b border-line">
          <div role="tablist" aria-label="Projects" onKeyDown={onTabKey} className="flex min-w-0 flex-1 overflow-x-auto [scrollbar-width:none]">
            {projects.map((t, i) => (
              <button
                key={t.id}
                id={`tab-${t.id}`}
                role="tab"
                type="button"
                aria-selected={i === index}
                aria-controls="project-panel"
                tabIndex={i === index ? 0 : -1}
                onClick={() => onIndex(i)}
                className={`relative shrink-0 border-r border-line px-4 py-3 font-mono text-xs transition-colors duration-150 ${
                  i === index ? "bg-ink text-fg" : "text-dim hover:text-fg"
                }`}
              >
                {i === index && <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-lime" />}
                {t.file}
              </button>
            ))}
          </div>
          <button ref={closeBtn} type="button" onClick={onClose} aria-label="Close project" className="px-4 text-dim transition-colors hover:text-lime">
            <X aria-hidden="true" className="size-4" />
          </button>
        </div>
        <div id="project-panel" role="tabpanel" aria-labelledby={`tab-${p.id}`} className="group overflow-hidden">
          <AnimatePresence mode="wait" initial={false} custom={direction}>
            <motion.div key={p.id} custom={direction} variants={swap} initial="enter" animate="center" exit="exit">
              <ProjectPreview p={p} sizes="(min-width: 896px) 896px, 100vw" />
              <Details p={p} />
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );
}
