"use client";
import { useEffect, useRef, useState } from "react";
import VariableProximity from "@/components/ui/VariableProximity";

/**
 * Hero headline with the VariableProximity effect: letters get heavier and shift toward the accent colour as the
 * mouse nears them. Plain text for touch devices and reduced motion (and on the server, so there is no hydration mismatch).
 */
export function HeroHeadline({ text }: { text: string }) {
  const box = useRef<HTMLSpanElement>(null);
  const [fancy, setFancy] = useState(false);

  useEffect(() => {
    setFancy(
      window.matchMedia("(pointer: fine) and (hover: hover)").matches &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    );
  }, []);

  return (
    <span ref={box} className="block">
      {fancy ? (
        <VariableProximity
          label={text}
          containerRef={box}
          fromFontVariationSettings="'wght' 500"
          toFontVariationSettings="'wght' 700"
          radius={120}
          falloff="gaussian"
          smoothing={0.25}
          toColor="#a3ff6b"
          scale={1.04}
          lift={0.05}
        />
      ) : (
        text
      )}
    </span>
  );
}
