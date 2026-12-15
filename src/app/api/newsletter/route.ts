import { NextRequest, NextResponse } from "next/server";
import { subscribe } from "@/lib/newsletter";

/**
 * Newsletter signup endpoint. Validates, applies light spam protection
 * (honeypot + per-IP rate limit), then hands off to `subscribe`, which is a
 * placeholder until an email marketing / CRM provider is chosen.
 */

export const dynamic = "force-dynamic";

const submissions = new Map<string, number[]>();
const WINDOW_MS = 60 * 60 * 1000;
const MAX_PER_WINDOW = 5;

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (submissions.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) return true;
  recent.push(now);
  submissions.set(ip, recent);
  return false;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  if (typeof body.company === "string" && body.company.trim() !== "") {
    return NextResponse.json({ ok: true }); // honeypot: pretend success
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many signups. Please try again later." },
      { status: 429 },
    );
  }

  const str = (v: unknown, max: number) =>
    typeof v === "string" ? v.trim().slice(0, max) : "";
  const email = str(body.email, 200);
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 },
    );
  }

  const outcome = await subscribe({
    email,
    firstName: str(body.firstName, 100) || undefined,
    source: str(body.sourcePage, 200) || undefined,
  });

  if (!outcome.ok) {
    console.error("[newsletter] signup not delivered:", outcome.detail, email);
    return NextResponse.json(
      { error: "Something went wrong. Please try again in a moment." },
      { status: 500 },
    );
  }
  return NextResponse.json({ ok: true });
}
