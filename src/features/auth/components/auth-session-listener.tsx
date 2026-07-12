"use client";

import { useQueryClient } from "@tanstack/react-query";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

import { getCurrentUser, refreshToken } from "@/features/auth/services";
import { onUnauthorized } from "@/shared/api/auth/auth-events";
import { buildLoginRedirectUrl } from "@/features/auth/utils/redirect";
import { isProtectedRoute } from "@/features/auth/utils/route-guards";
import {
  clearAuthSession,
  seedCurrentUser,
} from "@/features/auth/utils/session";
import { authTokenManager } from "@/shared/api/auth/token-manager";

/**
 * Bootstraps access tokens from the httpOnly refresh cookie after reload
 * on protected routes, and clears client state on unauthorized events.
 */
export function AuthSessionListener() {
  const queryClient = useQueryClient();
  const router = useRouter();
  const pathname = usePathname();
  const bootstrapped = useRef(false);

  useEffect(() => {
    return onUnauthorized(() => {
      clearAuthSession(queryClient);
      router.replace(buildLoginRedirectUrl());
      router.refresh();
    });
  }, [queryClient, router]);

  useEffect(() => {
    if (
      bootstrapped.current ||
      authTokenManager.hasAccessToken() ||
      !isProtectedRoute(pathname)
    ) {
      return;
    }

    bootstrapped.current = true;
    let cancelled = false;

    async function bootstrapSession() {
      try {
        const tokens = await refreshToken();
        if (cancelled) {
          return;
        }

        authTokenManager.setTokens(tokens.accessToken, tokens.expiresIn);
        const user = await getCurrentUser();
        if (cancelled) {
          return;
        }

        seedCurrentUser(queryClient, user);
      } catch {
        if (!cancelled) {
          clearAuthSession(queryClient);
        }
      }
    }

    void bootstrapSession();

    return () => {
      cancelled = true;
    };
  }, [pathname, queryClient]);

  return null;
}
