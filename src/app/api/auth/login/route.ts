import { NextRequest, NextResponse } from "next/server";
import { db, ensureDbReady } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";
import { createSessionToken, setSessionCookie, verifyPassword } from "@/lib/auth";

// Best-effort in-memory login throttle (per warm instance): slows
// credential stuffing. A shared store (e.g. Upstash) is the durable fix.
const loginAttempts = new Map<string, { count: number; resetAt: number }>();

export async function POST(req: NextRequest) {
  try {
    await ensureDbReady();
    const { email, password } = await req.json();
    const throttleKey = `${req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown"}:${String(email || "").toLowerCase()}`;
    const now = Date.now();
    const attempt = loginAttempts.get(throttleKey);
    if (attempt && attempt.resetAt > now && attempt.count >= 10) {
      return NextResponse.json({ error: "অনেকবার চেষ্টা করা হয়েছে, কিছুক্ষণ পরে আবার চেষ্টা করুন" }, { status: 429 });
    }
    const recordFailure = () => {
      const cur = loginAttempts.get(throttleKey);
      if (!cur || cur.resetAt <= now) loginAttempts.set(throttleKey, { count: 1, resetAt: now + 15 * 60 * 1000 });
      else cur.count += 1;
    };
    if (!email || !password) {
      return NextResponse.json({ error: "ইমেইল ও পাসওয়ার্ড আবশ্যক" }, { status: 400 });
    }

    const [user] = await db.select().from(users).where(eq(users.email, String(email).toLowerCase())).limit(1);

    if (!user) {
      recordFailure();
      return NextResponse.json({ error: "ভুল ইমেইল অথবা পাসওয়ার্ড" }, { status: 401 });
    }

    const valid = await verifyPassword(password, user.passwordHash);
    if (!valid) {
      recordFailure();
      return NextResponse.json({ error: "ভুল ইমেইল অথবা পাসওয়ার্ড" }, { status: 401 });
    }

    const token = await createSessionToken({
      userId: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    });
    loginAttempts.delete(throttleKey);
    await setSessionCookie(token);

    return NextResponse.json({ ok: true });
  } catch (err: any) {
    console.error("Login error:", err);
    return NextResponse.json({ error: "লগইন করতে সমস্যা হয়েছে" }, { status: 500 });
  }
}
