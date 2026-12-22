"use client";
import Image from "next/image";
import { motion, useMotionValue, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { site } from "@/config/site";
import PixelTransition from "@/components/ui/PixelTransition";
import { prefersReducedMotion } from "@/lib/boot";

const corner = "absolute size-4 border-lime/70";

/** Front face: the name as a monogram on a dotted grid with a slow scan line. */
function NameFace({ glyphY }: { glyphY?: MotionValue<number> }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-panel">
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:16px_16px]" />
      <motion.span
        aria-hidden="true"
        style={glyphY ? { y: glyphY } : undefined}
        className="absolute inset-0 flex items-center justify-center font-mono text-[5.5rem] font-semibold leading-none tracking-tight text-lime/90 sm:text-[7rem]"
      >
        {site.nickname}
      </motion.span>
      <span aria-hidden="true" className="absolute inset-x-0 bottom-5 text-center font-mono text-xs text-dim">{site.handle}</span>
      <span aria-hidden="true" className="scan absolute inset-x-0 h-px bg-lime/40" />
      <span className="sr-only">{`${site.name}. Hover, tap or focus this card to reveal the photo.`}</span>
    </div>
  );
}

/**
 * Profile card. It shows "RIO"; hovering (or tapping, or keyboard focus) dissolves it into the photo through
 * lime pixels. Without a photo it stays on the name face with a placeholder note.
 */
export function ProfileCard() {
  const wrap = useRef<HTMLElement>(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const tx = useSpring(rx, { stiffness: 150, damping: 18 });
  const ty = useSpring(ry, { stiffness: 150, damping: 18 });
  const { scrollYProgress } = useScroll({ target: wrap, offset: ["start end", "end start"] });
  const glyphY = useTransform(scrollYProgress, [0, 1], [-14, 14]);
  const hasPhoto = site.profileImage !== "PLACEHOLDER";

  function onMove(e: React.PointerEvent<HTMLElement>) {
    if (e.pointerType !== "mouse" || prefersReducedMotion()) return;
    const r = e.currentTarget.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 8);
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 8);
  }
  function reset() { rx.set(0); ry.set(0); }

  return (
    <figure ref={wrap} style={{ perspective: 800 }} onPointerMove={onMove} onPointerLeave={reset}>
      <motion.div style={{ rotateX: tx, rotateY: ty }} className="relative">
        {hasPhoto ? (
          <PixelTransition
            firstContent={<NameFace glyphY={glyphY} />}
            secondContent={
              <Image src={site.profileImage} alt={`Portrait of ${site.name}`} fill sizes="(min-width: 1024px) 30vw, 90vw" className="object-cover" />
            }
            pixelColor="#a3ff6b"
            mosaic={0.25}
            gridSize={14}
            gap={1}
            pattern="ripple"
            pixelAnimation="grow"
            pixelShape="square"
            randomness={0.3}
            animationStepDuration={0.35}
            trigger="hover"
            aspectRatio="125%"
            className="border border-line bg-panel"
            style={{ width: "100%" }}
          />
        ) : (
          <div className="relative aspect-[4/5] overflow-hidden border border-line bg-panel"><NameFace glyphY={glyphY} /></div>
        )}
        <span aria-hidden="true" className={`${corner} pointer-events-none left-3 top-3 z-10 border-l border-t`} />
        <span aria-hidden="true" className={`${corner} pointer-events-none right-3 top-3 z-10 border-r border-t`} />
        <span aria-hidden="true" className={`${corner} pointer-events-none bottom-3 left-3 z-10 border-b border-l`} />
        <span aria-hidden="true" className={`${corner} pointer-events-none bottom-3 right-3 z-10 border-b border-r`} />
      </motion.div>
      <figcaption className="mt-3 font-mono text-xs text-dim">
        {hasPhoto ? `${site.handle} · hover or tap to reveal` : "// placeholder: set site.profileImage"}
      </figcaption>
    </figure>
  );
}
