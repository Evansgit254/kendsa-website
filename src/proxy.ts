import { NextResponse, type NextRequest } from "next/server";
import { LOGIN_PATH, SESSION_COOKIE } from "@/lib/admin/cookie";

// A first, quick check in front of the admin dashboard (spec section 15.3).
// A request with no session cookie is sent to the sign-in page before any
// admin page starts to render.
//
// This only looks at whether a cookie is there. It is not what protects the
// dashboard: every admin page and every Server Action checks the session
// against the database itself, with requireAdmin().
export function proxy(request: NextRequest) {
  if (
    request.nextUrl.pathname === LOGIN_PATH ||
    request.cookies.has(SESSION_COOKIE)
  ) {
    return NextResponse.next();
  }
  return NextResponse.redirect(new URL(LOGIN_PATH, request.url));
}

export const config = { matcher: ["/admin", "/admin/:path*"] };
