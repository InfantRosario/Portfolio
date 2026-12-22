"use client";
import { useEffect, useState } from "react";
import { sections } from "@/config/site";

/** Bottom status bar. Ln tracks real scroll progress; no fake data. */
export function StatusBar({ activeId }: { activeId: string }) {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    const on = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setPct(max > 0 ? Math.round((window.scrollY / max) * 100) : 0);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const file = sections.find((s) => s.id === activeId)?.file ?? "";
  return (
    <footer className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-panel/95 font-mono text-[11px] text-dim">
      <div className="mx-auto flex h-7 max-w-7xl items-center justify-between px-4">
        <span className="truncate text-lime">~/ir.dev/{file}</span>
        <span aria-hidden="true">Ln {pct + 1}, Col 1 · UTF-8 · TypeScript React</span>
      </div>
    </footer>
  );
}
