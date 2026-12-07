import { NextResponse, type NextRequest } from "next/server";
import { ADMIN_COOKIE, verifyToken } from "./app/lib/session-token";

/**
 * Optimistic guard for the admin area.
 * The real authorization check still happens in every page/action through
 * `requireAdmin()`; this only avoids rendering an error shell for visitors
 * who have no session yet.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get(ADMIN_COOKIE)?.value;
  const authed = verifyToken(token);
  const isLogin = pathname === "/admin/login";

  if (!authed && !isLogin) {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }

  if (authed && isLogin) {
    return NextResponse.redirect(new URL("/admin", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
};
