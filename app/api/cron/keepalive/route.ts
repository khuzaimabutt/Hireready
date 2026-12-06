import { NextResponse } from "next/server";

/**
 * Keepalive endpoint. A Vercel Cron calls it every 3 days so the free
 * Supabase project never sees 7 days without database activity (it pauses
 * itself after that, and every sign-in then fails).
 *
 * It makes a deliberately failed sign-in. The auth service must read the users
 * table to know the login is wrong, so an "invalid credentials" answer proves
 * the database responded. Nothing is created or changed. No secret is needed.
 */
export const dynamic = "force-dynamic";

export async function GET() {
  const startedAt = Date.now();
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) {
    return NextResponse.json({ ok: false, error: "Supabase is not configured" }, { status: 500 });
  }
  try {
    const res = await fetch(`${url}/auth/v1/token?grant_type=password`, {
      method: "POST",
      headers: { apikey: key, "Content-Type": "application/json" },
      body: JSON.stringify({ email: "keepalive@invalid.test", password: "keepalive-not-a-real-password" }),
      signal: AbortSignal.timeout(20000),
    });
    const text = await res.text();
    const alive = res.status === 429 || /invalid_credentials|Invalid login credentials/.test(text);
    return NextResponse.json(
      { ok: alive, reason: "keepalive", timestamp: new Date().toISOString(), durationMs: Date.now() - startedAt },
      { status: alive ? 200 : 502 },
    );
  } catch {
    return NextResponse.json({ ok: false, error: "Keepalive failed", durationMs: Date.now() - startedAt }, { status: 502 });
  }
}
