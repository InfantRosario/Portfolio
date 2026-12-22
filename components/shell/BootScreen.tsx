"use client";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { markBooted, prefersReducedMotion } from "@/lib/boot";

const KEY = "ir-booted";
const LINES = ["ir.dev workspace", "mounting config/site.ts", "loading components", "starting terminal", "ready."];

/** Plays once per session. Any key or tap skips it. Skipped entirely for reduced motion. */
export function BootScreen() {
  const [open, setOpen] = useState(true);
  const [n, setN] = useState(0);

  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem(KEY) === "1"; } catch {}
    const finish = () => {
      try { sessionStorage.setItem(KEY, "1"); } catch {}
      setOpen(false);
      markBooted();
    };
    if (seen || prefersReducedMotion()) { finish(); return; }
    const id = setInterval(() => setN((v) => v + 1), 260);
    const stop = setTimeout(finish, LINES.length * 260 + 350);
    window.addEventListener("keydown", finish, { once: true });
    window.addEventListener("pointerdown", finish, { once: true });
    return () => {
      clearInterval(id); clearTimeout(stop);
      window.removeEventListener("keydown", finish);
      window.removeEventListener("pointerdown", finish);
    };
  }, []);

  return (
    <>
      {/* If JS is unavailable the overlay must not trap the page. */}
      <noscript><style>{".ir-boot{display:none}"}</style></noscript>
      <AnimatePresence>
        {open && (
          <motion.div
            key="boot"
            role="status"
            aria-label="Starting workspace. Press any key to skip."
            className="ir-boot fixed inset-0 z-50 flex items-end bg-ink p-6 font-mono text-sm text-dim sm:items-center sm:justify-center"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
          >
            <div className="w-full max-w-md">
              {LINES.slice(0, n).map((l, i) => (
                <p key={l} className={i === LINES.length - 1 ? "text-lime" : undefined}>
                  <span className="text-lime">&gt;</span> {l}
                </p>
              ))}
              <p className="mt-6 text-xs">press any key to skip</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
