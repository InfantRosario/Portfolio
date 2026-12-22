import { sections, site } from "@/config/site";
import { MobileNav } from "./MobileNav";
import { StatusDot } from "./StatusDot";

const tabs = sections.filter((s) => s.nav);

/** Editor-tab navigation (md+) or hamburger menu (below md). Non-nav sections highlight their parent tab. */
export function TabBar({ activeId }: { activeId: string }) {
  const current = sections.find((s) => s.id === activeId);
  const activeTab = current?.parent ?? current?.id;
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-ink/90 backdrop-blur-sm">
      <div className="mx-auto flex h-11 max-w-7xl items-stretch">
        <a href="#home" className="flex items-center border-r border-line px-4 font-mono text-sm font-semibold text-lime">
          {site.handle}
        </a>
        <nav aria-label="Primary" className="hidden min-w-0 flex-1 overflow-x-auto [scrollbar-width:none] md:flex">
          {tabs.map((t) => {
            const on = t.id === activeTab;
            return (
              <a
                key={t.id}
                href={`#${t.id}`}
                aria-current={on ? "true" : undefined}
                className={`relative flex shrink-0 items-center border-r border-line px-4 font-mono text-xs transition-colors duration-150 ${
                  on ? "bg-panel text-fg" : "text-dim hover:bg-panel/60 hover:text-fg"
                }`}
              >
                {on && <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-lime" />}
                {t.file}
                <span className="sr-only"> ({t.label})</span>
              </a>
            );
          })}
        </nav>
        <span aria-hidden="true" className="flex min-w-0 flex-1 items-center truncate px-3 font-mono text-xs text-dim md:hidden">
          {current?.file}
        </span>
        <div className="hidden items-center px-4 md:flex"><StatusDot label="online" /></div>
        <MobileNav activeTab={activeTab} />
      </div>
    </header>
  );
}
