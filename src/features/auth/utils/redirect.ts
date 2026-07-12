import { AUTH_ROUTES } from "@/features/auth/constants";
import { APP_ROUTES } from "@/shared/constants/app";

export function sanitizeRedirectPath(
  redirectTo: string | null | undefined,
  fallback: string = APP_ROUTES.home,
): string {
  if (!redirectTo || !redirectTo.startsWith("/") || redirectTo.startsWith("//")) {
    return fallback;
  }

  const authPaths = Object.values(AUTH_ROUTES);

  if (
    authPaths.some(
      (path) => redirectTo === path || redirectTo.startsWith(`${path}?`),
    )
  ) {
    return fallback;
  }

  return redirectTo;
}

export function buildLoginRedirectUrl(redirectTo?: string | null) {
  const safeRedirect = sanitizeRedirectPath(redirectTo, APP_ROUTES.home);

  if (safeRedirect === APP_ROUTES.home) {
    return AUTH_ROUTES.login;
  }

  const params = new URLSearchParams({ redirectTo: safeRedirect });
  return `${AUTH_ROUTES.login}?${params.toString()}`;
}
