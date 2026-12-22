"use client";
import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useState } from "react";
import { prefersReducedMotion } from "@/lib/boot";

const HOT = "a,button,[role='button'],[role='tab'],input,textarea,select,summary,label";

/**
 * Additive cursor: a precise dot plus a trailing ring that turns into an IDE-style selection box over
 * interactive elements. The system cursor is never hidden. Mouse + fine pointer + no reduced-motion only.
 */
export function CustomCursor() {
  const [on, setOn] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hot, setHot] = useState(false);
  const [down, setDown] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 420, damping: 38, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 420, damping: 38, mass: 0.5 });

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine) and (hover: hover)").matches || prefersReducedMotion()) return;
    setOn(true);
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      setHot(!!(e.target as Element | null)?.closest?.(HOT));
    };
    const leave = () => setVisible(false);
    const dn = () => setDown(true);
    const up = () => setDown(false);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", dn);
    window.addEventListener("pointerup", up);
    document.documentElement.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", dn);
      window.removeEventListener("pointerup", up);
      document.documentElement.removeEventListener("mouseleave", leave);
    };
  }, [x, y]);

  if (!on) return null;
  const scale = down ? 0.75 : hot ? 1.5 : 1;
  return (
    <div aria-hidden="true" data-cursor className="pointer-events-none fixed inset-0 z-[90]">
      <motion.div style={{ x: sx, y: sy }} className="absolute left-0 top-0 -ml-4 -mt-4">
        <motion.div
          animate={{ scale, opacity: visible ? 1 : 0 }}
          transition={{ duration: 0.15 }}
          className={`size-8 border transition-[border-radius,border-color,background-color] duration-150 ${
            hot ? "rounded-[3px] border-lime bg-lime/10" : "rounded-full border-lime/50"
          }`}
        />
      </motion.div>
      <motion.div style={{ x, y }} className="absolute left-0 top-0 -ml-[3px] -mt-[3px]">
        <div className={`size-1.5 rounded-full bg-lime transition-opacity duration-150 ${visible ? "opacity-100" : "opacity-0"}`} />
      </motion.div>
    </div>
  );
}
