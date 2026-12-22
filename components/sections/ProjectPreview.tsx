import Image from "next/image";
import type { Project } from "@/config/site";

/** 16:9 preview. Zooms slightly when an ancestor `.group` is hovered. Placeholder until `preview` is set. */
export function ProjectPreview({ p, sizes }: { p: Project; sizes: string }) {
  const hasImage = p.preview !== "PLACEHOLDER";
  return (
    <div className="relative aspect-video overflow-hidden border-b border-line bg-ink">
      <div className="absolute inset-0 transition-transform duration-500 ease-out group-hover:scale-105">
        {hasImage ? (
          <Image src={p.preview} alt={`${p.name} preview`} fill sizes={sizes} className="object-cover" />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:16px_16px]">
            <span aria-hidden="true" className="px-4 text-center font-mono text-lg text-lime/70 sm:text-2xl">{p.file}</span>
          </div>
        )}
      </div>
      {!hasImage && (
        <span className="absolute bottom-2 left-3 font-mono text-[11px] text-dim">// preview: placeholder</span>
      )}
    </div>
  );
}
