import { NextResponse, type NextRequest } from "next/server";

import { AUTH_SESSION_COOKIE } from "@/features/auth/constants";
import {
  getGuestRedirectPath,
  getProtectedRedirectPath,
} from "@/features/auth/utils/route-guards";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const cookieHeader = request.headers.get("cookie");

  const guestRedirect = getGuestRedirectPath(pathname);
  if (guestRedirect && hasSessionCookie(request)) {
    return NextResponse.redirect(new URL(guestRedirect, request.url));
  }

  const protectedRedirect = getProtectedRedirectPath(pathname, cookieHeader);
  if (protectedRedirect) {
    return NextResponse.redirect(new URL(protectedRedirect, request.url));
  }

  return NextResponse.next();
}

function hasSessionCookie(request: NextRequest) {
  return request.cookies.has(AUTH_SESSION_COOKIE);
}

export const config = {
  matcher: [
    "/login",
    "/register",
    "/forgot-password",
    "/reset-password",
    "/account/:path*",
    "/profile",
    "/profile/:path*",
    "/wishlist",
    "/orders",
    "/orders/:path*",
    "/recently-viewed",
  ],
};
