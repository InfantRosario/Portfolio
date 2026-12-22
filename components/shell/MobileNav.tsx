"use client";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { sections } from "@/config/site";

const tabs = sections.filter((s) => s.nav);

/** Hamburger menu for screens below md. Esc / outside click / link click close it; focus returns to the button. */
export function MobileNav({ activeTab }: { activeTab?: string }) {
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const first = useRef<HTMLAnchorElement>(null);
  const close = useCallback((restore = true) => {
    setOpen(false);
    if (restore) btn.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    first.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    const onDown = (e: PointerEvent) => { if (!(e.target as Element).closest("[data-mobile-nav]")) close(false); };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => { window.removeEventListener("keydown", onKey); window.removeEventListener("pointerdown", onDown); };
  }, [open, close]);

  return (
    <div data-mobile-nav className="flex items-stretch md:hidden">
      <button
        ref={btn}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => (open ? close() : setOpen(true))}
        className="border-l border-line px-4 text-dim transition-colors hover:text-lime"
      >
        {open ? <X aria-hidden="true" className="size-4" /> : <Menu aria-hidden="true" className="size-4" />}
      </button>
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="absolute inset-x-0 top-full border-b border-line bg-ink/95 backdrop-blur-sm"
          >
            <ul className="py-1">
              {tabs.map((t, i) => (
                <li key={t.id}>
                  <a
                    ref={i === 0 ? first : undefined}
                    href={`#${t.id}`}
                    onClick={() => setOpen(false)}
                    aria-current={t.id === activeTab ? "true" : undefined}
                    className={`flex items-baseline gap-3 px-5 py-3 font-mono text-sm transition-colors ${
                      t.id === activeTab ? "bg-panel text-lime" : "text-fg hover:bg-panel"
                    }`}
                  >
                    <span aria-hidden="true" className="text-dim">&gt;</span>
                    {t.file}
                    <span className="text-xs text-dim">{t.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  );
}
