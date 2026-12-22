import { SectionHeader } from "@/components/ui/SectionHeader";
import { CommitLog } from "./CommitLog";

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-h" className="border-b border-line px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeader id="experience" file="experience.log" title="Experience" />
        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          <p className="font-mono text-sm text-dim lg:col-span-3" aria-hidden="true">
            <span className="text-lime">$</span> git log --graph
          </p>
          <div className="lg:col-span-8"><CommitLog /></div>
        </div>
      </div>
    </section>
  );
}
