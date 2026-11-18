import { NextResponse } from "next/server";

/**
 * Consultation inquiry endpoint.
 * TODO (production): deliver to info@jamesandrewassociates.com via an email
 * provider (e.g. Resend/SMTP) and add rate limiting. Do not log message bodies
 * in production: inquiries may contain sensitive information.
 */
export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }

  // Honeypot: pretend success so bots learn nothing.
  if (typeof body.website === "string" && body.website.length > 0) return NextResponse.json({ ok: true });

  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim();
  const area = String(body.area ?? "").trim();
  const message = String(body.message ?? "").trim();

  if (!name || !/^\S+@\S+\.\S+$/.test(email) || !area || !message || body.consent !== "yes") {
    return NextResponse.json({ ok: false, error: "Missing or invalid fields" }, { status: 422 });
  }
  if (name.length > 200 || email.length > 320 || message.length > 5000) {
    return NextResponse.json({ ok: false, error: "Input too long" }, { status: 422 });
  }

  if (process.env.NODE_ENV !== "production") console.info("[contact] inquiry received from", email);
  return NextResponse.json({ ok: true });
}
