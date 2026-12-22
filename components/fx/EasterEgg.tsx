"use client";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { links } from "@/config/site";
import { prefersReducedMotion } from "@/lib/boot";

const SEQ = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];

function Overlay({ onClose }: { onClose: () => void }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { e.preventDefault(); onClose(); return; }
      if (e.key !== "Tab" || !panel.current) return;
      const f = Array.from(panel.current.querySelectorAll<HTMLElement>("a[href],button"));
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  useEffect(() => {
    const c = canvas.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx || prefersReducedMotion()) return; // reduced motion: static message only
    const size = 16;
    const chars = "01{}<>/;=+*#$";
    let w = 0, h = 0;
    let drops: number[] = [];
    const fit = () => {
      w = c.width = window.innerWidth;
      h = c.height = window.innerHeight;
      drops = Array.from({ length: Math.ceil(w / size) }, () => Math.random() * -50);
    };
    fit();
    window.addEventListener("resize", fit);
    const id = setInterval(() => {
      ctx.fillStyle = "rgba(9,9,11,0.12)";
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "#a3ff6b";
      ctx.font = `${size}px monospace`;
      drops.forEach((y, i) => {
        ctx.fillText(chars[Math.floor(Math.random() * chars.length)], i * size, y * size);
        drops[i] = y * size > h && Math.random() > 0.975 ? 0 : y + 1;
      });
    }, 50);
    return () => { clearInterval(id); window.removeEventListener("resize", fit); };
  }, []);

  return (
    <motion.div className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/90 p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
      <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 opacity-40" />
      <div ref={panel} role="dialog" aria-modal="true" aria-labelledby="egg-title" className="relative max-w-md border border-lime/60 bg-panel p-6 font-mono shadow-[0_0_60px_-10px_rgba(163,255,107,0.5)]">
        <p className="text-xs text-dim">$ sudo unlock --secret</p>
        <h2 id="egg-title" className="mt-2 text-2xl font-semibold text-lime">ACCESS GRANTED</h2>
        <p className="mt-3 text-sm leading-relaxed text-fg">You found the secret. If you&apos;re hiring, or just want to build something, let&apos;s talk.</p>
        <div className="mt-5 flex flex-wrap items-center gap-4">
          <a href={`mailto:${links.email}`} className="border border-lime bg-lime px-3 py-2 text-sm text-ink">email me</a>
          <button ref={closeBtn} type="button" onClick={onClose} className="text-sm text-dim underline-offset-4 hover:text-lime hover:underline">close (esc)</button>
        </div>
      </div>
    </motion.div>
  );
}

/** Secret shortcut: the Konami code. Ignored while typing in form fields. */
export function EasterEgg() {
  const [open, setOpen] = useState(false);
  const idx = useRef(0);
  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      if (k === SEQ[idx.current]) {
        idx.current++;
        if (idx.current === SEQ.length) { idx.current = 0; setOpen(true); }
      } else idx.current = k === SEQ[0] ? 1 : 0;
    };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, []);
  return <AnimatePresence>{open && <Overlay key="egg" onClose={() => setOpen(false)} />}</AnimatePresence>;
}
