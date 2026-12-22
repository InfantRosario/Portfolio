import { NextResponse } from "next/server";
import { links } from "@/config/site";

export const runtime = "nodejs";

// Best-effort in-memory limiter (resets on cold start / per instance). Add a shared store for production-scale abuse protection.
const hits = new Map<string, { n: number; reset: number }>();
const WINDOW_MS = 10 * 60_000;
const LIMIT = 5;
function isLimited(ip: string) {
  const now = Date.now();
  for (const [k, v] of hits) if (v.reset < now) hits.delete(k);
  const h = hits.get(ip);
  if (!h) { hits.set(ip, { n: 1, reset: now + WINDOW_MS }); return false; }
  h.n++;
  return h.n > LIMIT;
}

const oneLine = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/[\r\n]+/g, " ").trim().slice(0, max) : "");
const err = (status: number, error: string) => NextResponse.json({ ok: false, error }, { status });

export async function POST(req: Request) {
  // Same-origin only (browsers always send Origin on cross-site POSTs).
  const origin = req.headers.get("origin");
  if (origin) {
    try { if (new URL(origin).host !== req.headers.get("host")) return err(403, "forbidden"); }
    catch { return err(403, "forbidden"); }
  }

  let body: Record<string, unknown>;
  try { body = (await req.json()) as Record<string, unknown>; } catch { return err(400, "invalid"); }

  // Honeypot: real visitors never see this field. Pretend success, send nothing.
  if (typeof body.website === "string" && body.website.trim()) return NextResponse.json({ ok: true });

  const name = oneLine(body.name, 100);
  const email = oneLine(body.email, 200);
  const message = typeof body.message === "string" ? body.message.trim() : "";
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (name.length < 2 || !validEmail || message.length < 10 || message.length > 4000) return err(400, "invalid");

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (isLimited(ip)) return err(429, "rate_limited");

  const key = process.env.RESEND_API_KEY;
  if (!key) return err(503, "not_configured"); // honest failure: nothing was sent

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM || "Portfolio <onboarding@resend.dev>",
        to: [process.env.CONTACT_TO || links.email],
        reply_to: email,
        subject: `Portfolio message from ${name}`,
        text: `From: ${name} <${email}>\n\n${message}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error("Resend rejected the message, status", res.status);
      return err(502, "send_failed");
    }
    return NextResponse.json({ ok: true });
  } catch {
    return err(502, "send_failed");
  }
}
