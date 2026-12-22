"use client";
import { Check, Copy } from "lucide-react";
import { motion, type Variants } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { links, site } from "@/config/site";

const list: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };
const row: Variants = { hidden: { opacity: 0, x: -8 }, show: { opacity: 1, x: 0, transition: { duration: 0.25 } } };
const short = (u: string) => u.replace(/^https?:\/\/(www\.)?/, "");

export function ConnectPanel() {
  const [copied, setCopied] = useState<"idle" | "ok" | "fail">("idle");
  const t = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(t.current), []);

  async function copy() {
    try { await navigator.clipboard.writeText(links.email); setCopied("ok"); }
    catch { setCopied("fail"); }
    clearTimeout(t.current);
    t.current = setTimeout(() => setCopied("idle"), 2000);
  }

  const ext = "text-cyan underline-offset-4 hover:underline";
  return (
    <div className="border border-line bg-panel font-mono text-sm">
      <div className="flex items-center gap-2 border-b border-line px-3 py-2 text-xs text-dim">
        <span aria-hidden="true" className="flex gap-1.5">
          <i className="size-2 rounded-full bg-line" /><i className="size-2 rounded-full bg-line" /><i className="size-2 rounded-full bg-line" />
        </span>
        <span>connect.sh</span>
      </div>
      <div className="p-4 leading-7 sm:p-5">
        <p><span className="text-lime">$</span> connect --with infant</p>
        <motion.dl variants={list} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.6 }} className="mt-3 space-y-1">
          <motion.div variants={row} className="grid grid-cols-[6rem_1fr] gap-x-3">
            <dt className="text-cyan">STATUS:</dt><dd className="text-lime">{site.status}</dd>
          </motion.div>
          <motion.div variants={row} className="grid grid-cols-[6rem_1fr] gap-x-3">
            <dt className="text-cyan">EMAIL:</dt>
            <dd className="flex min-w-0 flex-wrap items-center gap-x-3">
              <a href={`mailto:${links.email}`} className={`${ext} break-all`}>{links.email}</a>
              <button type="button" onClick={copy} className="inline-flex items-center gap-1 border border-line px-2 py-0.5 text-xs text-lime transition-colors hover:border-lime">
                {copied === "ok" ? <Check aria-hidden="true" className="size-3" /> : <Copy aria-hidden="true" className="size-3" />}
                {copied === "ok" ? "copied" : "copy"}
                <span className="sr-only"> email address</span>
              </button>
              <span role="status" className="sr-only">
                {copied === "ok" ? "Email copied to clipboard" : copied === "fail" ? "Copy failed. Select the email address manually." : ""}
              </span>
            </dd>
          </motion.div>
          <motion.div variants={row} className="grid grid-cols-[6rem_1fr] gap-x-3">
            <dt className="text-cyan">LINKEDIN:</dt>
            <dd className="min-w-0 break-all">
              <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className={ext}>{short(links.linkedin)}<span className="sr-only"> (opens in a new tab)</span></a>
            </dd>
          </motion.div>
          <motion.div variants={row} className="grid grid-cols-[6rem_1fr] gap-x-3">
            <dt className="text-cyan">GITHUB:</dt>
            <dd className="min-w-0 break-all">
              <a href={links.github} target="_blank" rel="noopener noreferrer" className={ext}>{short(links.github)}<span className="sr-only"> (opens in a new tab)</span></a>
            </dd>
          </motion.div>
        </motion.dl>
      </div>
    </div>
  );
}
