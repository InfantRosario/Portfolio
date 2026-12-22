import { about, links, projects, site, skills } from "@/config/site";

export type Tone = "dim" | "ok" | "err" | "accent";
export type Line = { text: string; tone?: Tone };
const L = (text: string, tone?: Tone): Line => ({ text, tone });

export const COMMANDS = ["help", "about", "skills", "projects", "contact", "clear"] as const;
export type Command = (typeof COMMANDS)[number];

const DESC: Record<Command, string> = {
  help: "list commands",
  about: "who am i",
  skills: "tech stack",
  projects: "things i've built",
  contact: "get in touch",
  clear: "clear the screen",
};

const handlers: Record<Exclude<Command, "clear">, () => Line[]> = {
  help: () => COMMANDS.map((c) => L(`${c.padEnd(10)}${DESC[c]}`)),
  about: () => [
    L(`${site.name} · ${site.role}`, "accent"),
    L(`${about.education}, ${about.college}`),
    L(`interests: ${about.interests.join(", ")}`),
    L(about.mindset, "dim"),
  ],
  skills: () =>
    Object.entries(skills).map(([group, items]) => L(`${group.padEnd(12)}${items.join(", ")}`)),
  projects: () => projects.map((p, i) => L(`${i + 1}. ${p.name}  [${p.stack.slice(0, 3).join(", ")}…]`)),
  contact: () => [L(`email     ${links.email}`), L(`linkedin  ${links.linkedin}`), L(`github    ${links.github}`)],
};

/** Pure lookup against a fixed allow-list. Input is never evaluated or executed. */
export function run(raw: string): Line[] | "clear" {
  const cmd = raw.trim().toLowerCase();
  if (cmd === "clear") return "clear";
  if (cmd in handlers) return handlers[cmd as Exclude<Command, "clear">]();
  return [L(`command not found: ${raw.trim().slice(0, 40)}. try "help".`, "err")];
}
