import { about } from "@/config/site";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Journey } from "./Journey";
import { ProfileCard } from "./ProfileCard";
import { Whoami } from "./Whoami";

export function About() {
  return (
    <section id="about" aria-labelledby="about-h" className="border-b border-line px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeader id="about" file="about.md" title={about.mindset} />
        <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-dim">
          I studied {about.education} at {about.college}, and now I spend my time on {about.interests.join(", ").replace(/, ([^,]*)$/, " and $1").toLowerCase()}.
        </p>
        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7"><Whoami /></div>
          <div className="mx-auto w-full max-w-xs lg:col-span-4 lg:col-start-9 lg:-mt-10 lg:max-w-none"><ProfileCard /></div>
        </div>
        <div className="mt-24 grid gap-8 lg:grid-cols-12">
          <h3 className="font-mono text-sm text-dim lg:col-span-3">// journey</h3>
          <div className="lg:col-span-8"><Journey /></div>
        </div>
      </div>
    </section>
  );
}
