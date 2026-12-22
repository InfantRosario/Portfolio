"use client";
import { animate, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/boot";

/** Counts up to the real value once when scrolled into view. The true value is always exposed to assistive tech. */
export function CgpaCount({ value, digits = 1 }: { value: number; digits?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (prefersReducedMotion()) { setShown(value); return; }
    const c = animate(0, value, { duration: 1.2, ease: [0.22, 1, 0.36, 1], onUpdate: setShown });
    return () => c.stop();
  }, [inView, value]);

  return (
    <span ref={ref} aria-label={String(value)} className="tabular-nums">
      <span aria-hidden="true">{shown.toFixed(digits)}</span>
    </span>
  );
}
