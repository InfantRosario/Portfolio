"use client";
import { useEffect, useState } from "react";

/**
 * Hydration-safe reduced-motion flag. Always false on the server and on the first client render,
 * then syncs with the OS setting after mount. Use this (not Motion's useReducedMotion) whenever the
 * value changes what is rendered, so server and client markup match.
 */
export function useReducedMotionSafe() {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduce(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  return reduce;
}
