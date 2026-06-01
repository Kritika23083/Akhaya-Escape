import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const token = request.cookies.get("auth_session")?.value || request.cookies.get("admin_session")?.value;
  let sessionPayload: any = null;

  if (token) {
    try {
      const secret = new TextEncoder().encode(process.env.AUTH_SECRET || process.env.JWT_SECRET);
      const { payload } = await jwtVerify(token, secret);
      sessionPayload = payload;
    } catch (error) {
      // Invalid token
    }
  }

  // Protect /admin routes
  if (pathname.startsWith("/admin") && pathname !== "/admin/login") {
    if (!sessionPayload || sessionPayload.role !== "ADMIN") {
      return NextResponse.redirect(new URL("/admin/login", request.url));
    }
  }

  // Redirect from login if already admin
  if (pathname === "/admin/login") {
    if (sessionPayload && sessionPayload.role === "ADMIN") {
      return NextResponse.redirect(new URL("/admin", request.url));
    }
  }

  // Protect /host routes
  if (pathname.startsWith("/host") && pathname !== "/login" && pathname !== "/signup") {
    if (!sessionPayload || sessionPayload.role !== "HOST") {
      return NextResponse.redirect(new URL("/login?callbackUrl=" + encodeURIComponent(pathname), request.url));
    }
  }

  // Protect /account routes
  if (pathname.startsWith("/account") && pathname !== "/login" && pathname !== "/signup") {
    if (!sessionPayload || sessionPayload.role !== "TRAVELLER") {
      return NextResponse.redirect(new URL("/login?callbackUrl=" + encodeURIComponent(pathname), request.url));
    }
  }

  // If going to user login but already logged in
  if (pathname === "/login" || pathname === "/signup") {
    if (sessionPayload) {
      if (sessionPayload.role === "HOST") return NextResponse.redirect(new URL("/host", request.url));
      if (sessionPayload.role === "TRAVELLER") return NextResponse.redirect(new URL("/account", request.url));
      if (sessionPayload.role === "ADMIN") return NextResponse.redirect(new URL("/admin", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/host/:path*", "/account/:path*", "/login", "/signup"],
};
