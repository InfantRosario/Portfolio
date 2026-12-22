import { site } from "@/config/site";
import { CodeEditor } from "./CodeEditor";
import { HeroHeadline } from "./HeroHeadline";
import { FloatingSymbols } from "./FloatingSymbols";
import { Terminal } from "@/components/terminal/Terminal";

const btn =
  "inline-flex items-center gap-2 border px-4 py-2.5 font-mono text-sm transition-transform duration-150 motion-safe:hover:-translate-y-0.5";

export function Hero() {
  const hasResume = site.resumeUrl !== "PLACEHOLDER";
  return (
    <section id="home" aria-labelledby="home-h" className="relative flex min-h-[calc(100dvh-4.5rem)] items-center overflow-hidden border-b border-line px-6 py-16">
      <FloatingSymbols />
      <div className="relative mx-auto grid w-full max-w-7xl gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-6 lg:pt-10">
          <h1 id="home-h" className="text-5xl font-medium leading-[0.98] tracking-tight sm:text-6xl xl:text-7xl">
            <HeroHeadline text={site.tagline} />
          </h1>
          <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-dim">{site.intro}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#projects" className={`${btn} border-lime bg-lime text-ink`}>
              <span aria-hidden="true">$</span> ./explore-projects
            </a>
            {hasResume ? (
              <a href={site.resumeUrl} download className={`${btn} border-line text-fg hover:border-lime`}>
                download_resume()
              </a>
            ) : (
              <button type="button" aria-disabled="true" aria-describedby="resume-note" className={`${btn} cursor-not-allowed border-dashed border-line text-dim`}>
                download_resume()
              </button>
            )}
          </div>
          {!hasResume && (
            <p id="resume-note" className="mt-3 font-mono text-xs text-dim">
              // placeholder: add a PDF to /public and set site.resumeUrl
            </p>
          )}
        </div>
        <div className="lg:col-span-6 lg:translate-y-6">
          <CodeEditor />
          <div className="mt-4 lg:ml-12"><Terminal /></div>
        </div>
      </div>
      <a href="#about" className="absolute bottom-4 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 font-mono text-[11px] text-dim sm:flex">
        <span>scroll</span>
        <span aria-hidden="true" className="scroll-cue block h-6 w-px bg-lime" />
        <span className="sr-only">to About</span>
      </a>
    </section>
  );
}
