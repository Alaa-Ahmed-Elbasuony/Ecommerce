import {
  AUTH_ROUTES,
  AUTH_SESSION_COOKIE,
  GUEST_ONLY_ROUTES,
  PROTECTED_ROUTE_PREFIXES,
} from "@/features/auth/constants";
import { APP_ROUTES } from "@/shared/constants/app";

export function isGuestOnlyRoute(pathname: string): boolean {
  return GUEST_ONLY_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`),
  );
}

export function isProtectedRoute(pathname: string): boolean {
  return PROTECTED_ROUTE_PREFIXES.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`),
  );
}

/**
 * Parses a Cookie header and checks for a non-empty session cookie.
 * Avoids substring false-positives (e.g. `xrefreshToken=`).
 * Note: presence alone is not cryptographic proof of auth — the API
 * must still validate the token. Middleware only gates UX redirects.
 */
export function hasAuthSessionCookie(
  cookieHeader: string | null | undefined,
): boolean {
  if (!cookieHeader) {
    return false;
  }

  for (const part of cookieHeader.split(";")) {
    const separatorIndex = part.indexOf("=");
    if (separatorIndex === -1) {
      continue;
    }

    const name = part.slice(0, separatorIndex).trim();
    const value = part.slice(separatorIndex + 1).trim();

    if (name === AUTH_SESSION_COOKIE && value.length > 0) {
      return true;
    }
  }

  return false;
}

export function getGuestRedirectPath(pathname: string) {
  return isGuestOnlyRoute(pathname) ? APP_ROUTES.home : null;
}

export function getProtectedRedirectPath(
  pathname: string,
  cookieHeader: string | null | undefined,
) {
  if (!isProtectedRoute(pathname) || hasAuthSessionCookie(cookieHeader)) {
    return null;
  }

  const params = new URLSearchParams({ redirectTo: pathname });
  return `${AUTH_ROUTES.login}?${params.toString()}`;
}
