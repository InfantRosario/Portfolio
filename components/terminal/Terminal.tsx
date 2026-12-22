"use client";
import { useEffect, useRef, useState } from "react";
import { COMMANDS, run, type Line } from "./commands";

const tone: Record<NonNullable<Line["tone"]> | "none", string> = {
  none: "text-fg", dim: "text-dim", ok: "text-lime", err: "text-[#ff7a7a]", accent: "text-cyan",
};
const WELCOME: Line[] = [{ text: 'simulated terminal · type "help" for commands', tone: "dim" }];

export function Terminal() {
  const [lines, setLines] = useState<Line[]>(WELCOME);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [cursor, setCursor] = useState(-1);
  const input = useRef<HTMLInputElement>(null);
  const log = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // scroll the log itself; scrollIntoView would drag the whole page.
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [lines]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const raw = value.trim();
    if (!raw) return;
    setHistory((h) => [...h, raw]);
    setCursor(-1);
    setValue("");
    const out = run(raw);
    setLines((prev) => (out === "clear" ? [] : [...prev, { text: `$ ${raw}`, tone: "ok" }, ...out]));
  }

  function onKey(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowUp" && history.length) {
      e.preventDefault();
      const i = cursor === -1 ? history.length - 1 : Math.max(0, cursor - 1);
      setCursor(i); setValue(history[i]);
    } else if (e.key === "ArrowDown" && cursor !== -1) {
      e.preventDefault();
      const i = cursor + 1;
      if (i >= history.length) { setCursor(-1); setValue(""); } else { setCursor(i); setValue(history[i]); }
    } else if (e.key === "Tab" && value) {
      const m = COMMANDS.filter((c) => c.startsWith(value.toLowerCase()));
      if (m.length === 1) { e.preventDefault(); setValue(m[0]); }
    }
  }

  return (
    <div className="border border-line bg-panel font-mono text-[13px]" onClick={() => input.current?.focus()}>
      <div className="flex items-center gap-2 border-b border-line px-3 py-2 text-xs text-dim">
        <span aria-hidden="true" className="flex gap-1.5">
          <i className="size-2 rounded-full bg-line" /><i className="size-2 rounded-full bg-line" /><i className="size-2 rounded-full bg-line" />
        </span>
        <span>terminal</span>
      </div>
      <div ref={log} role="log" aria-label="Terminal output" className="h-44 overflow-y-auto px-3 pt-3 leading-6">
        {lines.map((l, i) => (
          <p key={i} className={`whitespace-pre-wrap break-words ${tone[l.tone ?? "none"]}`}>{l.text}</p>
        ))}
      </div>
      <form onSubmit={submit} className="flex items-center gap-2 px-3 pb-3 pt-1">
        <label htmlFor="term-input" className="shrink-0 text-lime">visitor@ir.dev:~$</label>
        <input
          id="term-input"
          ref={input}
          aria-label="Terminal command"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={onKey}
          autoComplete="off"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          maxLength={40}
          className="min-w-0 flex-1 bg-transparent text-fg caret-lime outline-none"
        />
      </form>
    </div>
  );
}
