import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Best-effort limit per IP (resets when the server instance restarts).
const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

const oneLine = (v: string) => v.replace(/[\r\n]+/g, " ").trim();
const escapeHtml = (v: string) =>
  v
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ success: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: bots fill the hidden field. Pretend success, send nothing.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ success: true });
  }

  const name = typeof body.name === "string" ? oneLine(body.name) : "";
  const email = typeof body.email === "string" ? oneLine(body.email) : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!name || !email || !message) {
    return NextResponse.json({ success: false, error: "All fields are required." }, { status: 400 });
  }
  if (name.length > 100 || email.length > 200 || message.length > 5000) {
    return NextResponse.json({ success: false, error: "One of the fields is too long." }, { status: 400 });
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ success: false, error: "Please enter a valid email address." }, { status: 400 });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (limited(ip)) {
    return NextResponse.json(
      { success: false, error: "Too many messages. Please try again in a few minutes." },
      { status: 429 },
    );
  }

  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const to = process.env.CONTACT_TO_EMAIL || user;
  if (!user || !pass || !to) {
    console.error("Contact form: SMTP_USER / SMTP_PASS / CONTACT_TO_EMAIL are not set.");
    return NextResponse.json(
      { success: false, error: "Email is not configured on the server yet. Please email me directly." },
      { status: 503 },
    );
  }

  const port = Number(process.env.SMTP_PORT || 465);
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port,
    secure: process.env.SMTP_SECURE ? process.env.SMTP_SECURE === "true" : port === 465,
    auth: { user, pass },
  });

  try {
    await transporter.sendMail({
      // Mail servers only let you send "from" an address you own, so the sender
      // is your own mailbox. The visitor's address goes in Reply-To, so
      // pressing Reply writes straight to them.
      from: { name: `${name} (via portfolio)`, address: user },
      replyTo: { name, address: email },
      to,
      subject: name, // Name = subject
      text: `${message}\n\n--\nFrom: ${name} <${email}>`,
      html: `<div style="font-family:system-ui,sans-serif;font-size:15px;line-height:1.6;white-space:pre-wrap">${escapeHtml(
        message,
      )}</div><hr style="border:none;border-top:1px solid #ddd;margin:20px 0"><p style="font-family:system-ui,sans-serif;font-size:13px;color:#555">From: <strong>${escapeHtml(
        name,
      )}</strong> &lt;${escapeHtml(email)}&gt;</p>`,
    });
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Contact form send failed:", err);
    return NextResponse.json(
      { success: false, error: "Could not send your message right now. Please try again later." },
      { status: 502 },
    );
  }
}
