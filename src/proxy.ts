import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";

const SESSION_COOKIE = "btcp_session";
const secretString = process.env.AUTH_SECRET || "btcp-dev-secret-change-me-please-32chars";
const secret = new TextEncoder().encode(secretString);

// Private app area: login is free, but a session is required.
// Everything else (homepage, guides, knowledge-base, calculators, lawyers,
// deadlines, pricing, login, register, checkout/confirmation) stays open.
const PRIVATE_PREFIXES = ["/dashboard", "/clients", "/returns", "/gifts"];
const PRIVATE_EXACT = ["/subscription"];

function isPrivatePath(pathname: string): boolean {
  if (PRIVATE_EXACT.includes(pathname)) return true;
  return PRIVATE_PREFIXES.some(
    (p) => pathname === p || pathname.startsWith(p + "/")
  );
}

export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (!isPrivatePath(pathname)) {
    return NextResponse.next();
  }

  const token = req.cookies.get(SESSION_COOKIE)?.value;
  let valid = false;
  if (token) {
    try {
      await jwtVerify(token, secret);
      valid = true;
    } catch {
      valid = false;
    }
  }

  if (!valid) {
    const loginUrl = new URL("/login", req.url);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
