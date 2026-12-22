"use client";
import { ChevronRight } from "lucide-react";
import { useId, useState } from "react";

/** Accessible expand/collapse. Height animates via grid rows; closed content is inert (no tab stops, hidden from AT). */
export function Disclosure({ label, children }: { label: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-1.5 font-mono text-xs text-lime transition-colors hover:text-fg"
      >
        <ChevronRight aria-hidden="true" className={`size-3.5 transition-transform duration-200 ${open ? "rotate-90" : ""}`} />
        {label}
      </button>
      <div id={id} inert={!open} className={`grid transition-[grid-template-rows] duration-300 ease-out ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <div className="overflow-hidden">
          <div className="pt-3">{children}</div>
        </div>
      </div>
    </div>
  );
}
