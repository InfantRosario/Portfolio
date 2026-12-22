const SYMBOLS = [
  { s: "{ }", x: "6%", y: "18%", d: "9s", c: "text-lime" },
  { s: "=>", x: "44%", y: "8%", d: "11s", c: "text-cyan" },
  { s: "</>", x: "92%", y: "26%", d: "10s", c: "text-violet" },
  { s: "[ ]", x: "12%", y: "74%", d: "12s", c: "text-cyan" },
  { s: "&&", x: "58%", y: "88%", d: "8s", c: "text-violet" },
  { s: "#", x: "88%", y: "70%", d: "13s", c: "text-lime" },
];

/** Purely decorative. Hidden from assistive tech; motion collapses under reduced-motion. */
export function FloatingSymbols() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {SYMBOLS.map((k) => (
        <span
          key={k.s}
          className={`float absolute font-mono text-2xl opacity-[0.14] ${k.c}`}
          style={{ left: k.x, top: k.y, ["--d" as string]: k.d }}
        >
          {k.s}
        </span>
      ))}
    </div>
  );
}
