"use client";
import { motion } from "motion/react";
import { useState } from "react";
import { links } from "@/config/site";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";

type Field = "name" | "email" | "message";
type Status = "idle" | "sending" | "sent" | "unconfigured" | "limited" | "failed";
const MAX = 4000;
const input = "w-full border border-line bg-ink px-3 py-2 font-mono text-sm text-fg outline-none transition-colors focus:border-lime aria-[invalid=true]:border-[#ff7a7a]";

function SuccessMark({ reduce }: { reduce: boolean }) {
  const t = (delay: number) => ({ duration: reduce ? 0 : 0.5, delay: reduce ? 0 : delay, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] });
  return (
    <svg viewBox="0 0 52 52" aria-hidden="true" className="size-16 fill-none stroke-lime" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <motion.circle cx="26" cy="26" r="24" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={t(0)} />
      <motion.path d="M14 27l8 8 16-17" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={t(0.35)} />
    </svg>
  );
}

export function ContactForm() {
  const reduce = useReducedMotionSafe();
  const [v, setV] = useState({ name: "", email: "", message: "", website: "" });
  const [errs, setErrs] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState<Status>("idle");

  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setV((s) => ({ ...s, [k]: e.target.value }));

  function validate() {
    const e: Partial<Record<Field, string>> = {};
    if (v.name.trim().length < 2) e.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) e.email = "Enter a valid email address.";
    const n = v.message.trim().length;
    if (n < 10) e.message = "Message should be at least 10 characters.";
    else if (n > MAX) e.message = `Keep it under ${MAX} characters.`;
    return e;
  }

  async function submit(ev: React.FormEvent) {
    ev.preventDefault();
    if (status === "sending") return;
    const e = validate();
    setErrs(e);
    const first = (["name", "email", "message"] as Field[]).find((k) => e[k]);
    if (first) { document.getElementById(`c-${first}`)?.focus(); return; }
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(v) });
      if (res.ok) { setStatus("sent"); setV({ name: "", email: "", message: "", website: "" }); }
      else if (res.status === 503) setStatus("unconfigured");
      else if (res.status === 429) setStatus("limited");
      else setStatus("failed");
    } catch { setStatus("failed"); }
  }

  const mailto = `mailto:${links.email}?subject=${encodeURIComponent(`Portfolio message from ${v.name || "a visitor"}`)}&body=${encodeURIComponent(v.message)}`;

  if (status === "sent") {
    return (
      <div role="status" className="flex flex-col items-start gap-4 border border-line bg-panel p-8">
        <SuccessMark reduce={reduce} />
        <h3 className="text-2xl font-semibold">Message sent.</h3>
        <p className="text-dim">Thanks for reaching out. I&apos;ll reply to the email address you provided.</p>
        <button type="button" onClick={() => setStatus("idle")} className="font-mono text-sm text-lime underline-offset-4 hover:underline">send another message</button>
      </div>
    );
  }

  const fieldErr = (k: Field) => errs[k] && <p id={`c-${k}-err`} className="mt-1 font-mono text-xs text-[#ff7a7a]">{errs[k]}</p>;
  const label = "mb-1 block font-mono text-xs text-dim";

  return (
    <form onSubmit={submit} noValidate className="space-y-5 border border-line bg-panel p-5 sm:p-6">
      <div>
        <label htmlFor="c-name" className={label}>name</label>
        <input id="c-name" name="name" autoComplete="name" value={v.name} onChange={set("name")} maxLength={100}
          aria-invalid={!!errs.name} aria-describedby={errs.name ? "c-name-err" : undefined} className={input} />
        {fieldErr("name")}
      </div>
      <div>
        <label htmlFor="c-email" className={label}>email</label>
        <input id="c-email" name="email" type="email" autoComplete="email" value={v.email} onChange={set("email")} maxLength={200}
          aria-invalid={!!errs.email} aria-describedby={errs.email ? "c-email-err" : undefined} className={input} />
        {fieldErr("email")}
      </div>
      <div>
        <label htmlFor="c-message" className={label}>message</label>
        <textarea id="c-message" name="message" rows={6} value={v.message} onChange={set("message")}
          aria-invalid={!!errs.message} aria-describedby={errs.message ? "c-message-err" : undefined} className={`${input} resize-y`} />
        <div className="mt-1 flex justify-between">
          <span>{fieldErr("message")}</span>
          <span className="font-mono text-xs text-dim">{v.message.length}/{MAX}</span>
        </div>
      </div>
      {/* Honeypot: hidden from people and assistive tech; bots tend to fill it. */}
      <div className="sr-only" aria-hidden="true">
        <label>Website<input tabIndex={-1} autoComplete="off" name="website" value={v.website} onChange={set("website")} /></label>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" aria-busy={status === "sending"} disabled={status === "sending"}
          className="inline-flex items-center gap-2 border border-lime bg-lime px-4 py-2.5 font-mono text-sm text-ink transition-transform duration-150 disabled:opacity-70 motion-safe:hover:-translate-y-0.5">
          {status === "sending" ? <>sending<span className="caret">_</span></> : "send_message()"}
        </button>
        <a href={mailto} className="font-mono text-xs text-dim underline-offset-4 hover:text-lime hover:underline">or open in your email app</a>
      </div>

      <div role="status" aria-live="polite">
        {status === "unconfigured" && (
          <p className="border border-dashed border-line p-3 font-mono text-xs text-dim">
            Email delivery isn&apos;t set up on this site yet, so nothing was sent. Please email me directly at{" "}
            <a href={mailto} className="text-lime underline">{links.email}</a>.
          </p>
        )}
        {status === "limited" && (
          <p className="border border-dashed border-line p-3 font-mono text-xs text-dim">Too many attempts. Please wait a few minutes and try again.</p>
        )}
        {status === "failed" && (
          <p className="border border-dashed border-line p-3 font-mono text-xs text-dim">
            Something went wrong and your message wasn&apos;t sent. Please try again, or email{" "}
            <a href={mailto} className="text-lime underline">{links.email}</a> directly.
          </p>
        )}
      </div>
    </form>
  );
}
