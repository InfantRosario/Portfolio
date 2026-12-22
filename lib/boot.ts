/** Tiny pub/sub so the hero editor waits for the boot screen before typing. */
const EVT = "ir:booted";
export function markBooted() {
  document.documentElement.dataset.booted = "1";
  window.dispatchEvent(new Event(EVT));
}
export function onBooted(cb: () => void) {
  if (document.documentElement.dataset.booted === "1") {
    cb();
    return () => {};
  }
  window.addEventListener(EVT, cb, { once: true });
  return () => window.removeEventListener(EVT, cb);
}
export const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
