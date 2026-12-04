import { NextResponse } from "next/server";
import { site } from "@/data/site";

/**
 * Consultation inquiry endpoint. Sends the inquiry by email through Resend (https://resend.com).
 *
 * Required environment variables (set in Vercel → Settings → Environment Variables):
 *   RESEND_API_KEY      API key from Resend
 *   CONTACT_TO_EMAIL    where inquiries go, e.g. Legal@jaslegal.org
 *   CONTACT_FROM_EMAIL  a verified sender on the domain, e.g. "Website <website@jaslegal.org>"
 *
 * Without them: development logs the inquiry and succeeds (so the form can be tested);
 * production returns 503 so the visitor is told to email the firm instead of silently losing the message.
 * Message bodies are never logged in production: inquiries can contain sensitive information.
 */

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

const clean = (v: unknown, max: number) => String(v ?? "").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, max);

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }

  // Honeypot: pretend success so bots learn nothing.
  if (typeof body.website === "string" && body.website.length > 0) return NextResponse.json({ ok: true });

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) return NextResponse.json({ ok: false, error: "Too many requests" }, { status: 429 });

  const name = clean(body.name, 200);
  const email = clean(body.email, 320);
  const area = clean(body.area, 200);
  const message = clean(body.message, 5000);

  if (!name || !/^\S+@\S+\.\S+$/.test(email) || !area || !message || body.consent !== "yes") {
    return NextResponse.json({ ok: false, error: "Missing or invalid fields" }, { status: 422 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !to || !from) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[contact] email not configured; inquiry from", email, "(dev only, not sent)");
      return NextResponse.json({ ok: true });
    }
    console.error("[contact] RESEND_API_KEY / CONTACT_TO_EMAIL / CONTACT_FROM_EMAIL are not set");
    return NextResponse.json({ ok: false, error: "Email is not configured" }, { status: 503 });
  }

  const text = [
    "New consultation inquiry from the website",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    `Practice area: ${area}`,
    "",
    "Message:",
    message,
    "",
    "—",
    "Submitting the form does not create an attorney-client relationship.",
  ].join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `New website inquiry — ${area}`,
        text,
      }),
    });
    if (!res.ok) {
      console.error("[contact] Resend error status", res.status);
      return NextResponse.json({ ok: false, error: "Email could not be sent" }, { status: 502 });
    }
  } catch {
    return NextResponse.json({ ok: false, error: "Email could not be sent" }, { status: 502 });
  }

  // Confirmation to the visitor. Best effort: a failure here must not fail the inquiry.
  const firstName = name.split(/\s+/)[0];
  const confirmation = [
    `Hello ${firstName},`,
    "",
    `Thank you for contacting ${site.name}. We have received your inquiry about: ${area}.`,
    "",
    `We respond to inquiries during business hours (${site.hours}).`,
    "",
    "Please note:",
    "- This message confirms receipt only. Contacting the firm or receiving this email does not create an attorney-client relationship.",
    "- Please do not reply with confidential or privileged information.",
    "",
    `If your matter is urgent, you can call ${site.phone}.`,
    "",
    site.name,
    `${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}`,
    "",
    "Attorney advertising. This email is for general information and is not legal advice.",
  ].join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [email],
        reply_to: to,
        subject: `We received your inquiry — ${site.name}`,
        text: confirmation,
      }),
    });
    if (!res.ok) console.error("[contact] confirmation email failed, status", res.status);
  } catch {
    console.error("[contact] confirmation email failed");
  }

  return NextResponse.json({ ok: true });
}
