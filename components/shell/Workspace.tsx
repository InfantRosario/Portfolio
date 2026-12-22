"use client";
import { MotionConfig } from "motion/react";
import { sections } from "@/config/site";
import { BackToTop } from "@/components/fx/BackToTop";
import { CustomCursor } from "@/components/fx/CustomCursor";
import { EasterEgg } from "@/components/fx/EasterEgg";
import { useActiveSection } from "@/hooks/useActiveSection";
import { BootScreen } from "./BootScreen";
import { StatusBar } from "./StatusBar";
import { TabBar } from "./TabBar";

const ids = sections.map((s) => s.id);

export function Workspace({ children }: { children: React.ReactNode }) {
  const active = useActiveSection(ids);
  return (
    // Motion's reducedMotion defaults to "never", so opt in explicitly.
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:bg-lime focus:px-3 focus:py-2 focus:font-mono focus:text-sm focus:text-ink"
      >
        Skip to content
      </a>
      <BootScreen />
      <TabBar activeId={active} />
      <main id="main" tabIndex={-1} className="pb-7 pt-11 outline-none">{children}</main>
      <StatusBar activeId={active} />
      <BackToTop />
      <CustomCursor />
      <EasterEgg />
    </MotionConfig>
  );
}
