"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

import { AUTH_QUERY_KEYS } from "@/features/auth/constants";
import {
  getCurrentUser,
  login,
  logout,
  register,
} from "@/features/auth/services";
import type { LoginRequest, RegisterRequest } from "@/features/auth/types";
import { onUnauthorized } from "@/shared/api/auth/auth-events";
import { buildLoginRedirectUrl, sanitizeRedirectPath } from "@/features/auth/utils/redirect";
import {
  clearAuthSession,
  persistAuthSession,
  seedCurrentUser,
} from "@/features/auth/utils/session";
import { authTokenManager } from "@/shared/api/auth/token-manager";
import { isUnauthorizedError } from "@/shared/api/errors";
import { APP_ROUTES } from "@/shared/constants/app";

type AuthMutationOptions = {
  redirectTo?: string | null;
};

function useAuthRedirect() {
  const router = useRouter();

  return (redirectTo?: string | null) => {
    router.replace(sanitizeRedirectPath(redirectTo, APP_ROUTES.home));
    router.refresh();
  };
}

export function useLogin(options: AuthMutationOptions = {}) {
  const queryClient = useQueryClient();
  const redirect = useAuthRedirect();

  return useMutation({
    mutationFn: (payload: LoginRequest) => login(payload),
    onSuccess: (session) => {
      persistAuthSession(session);
      seedCurrentUser(queryClient, session.user);
      redirect(options.redirectTo);
    },
  });
}

export function useRegister(options: AuthMutationOptions = {}) {
  const queryClient = useQueryClient();
  const redirect = useAuthRedirect();

  return useMutation({
    mutationFn: (payload: RegisterRequest) => register(payload),
    onSuccess: (session) => {
      persistAuthSession(session);
      seedCurrentUser(queryClient, session.user);
      redirect(options.redirectTo);
    },
  });
}

export function useLogout() {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: logout,
    onSettled: () => {
      clearAuthSession(queryClient);
      router.replace(buildLoginRedirectUrl());
      router.refresh();
    },
  });
}

export function useCurrentUser(options?: { enabled?: boolean }) {
  const queryClient = useQueryClient();
  const enabled = options?.enabled ?? authTokenManager.hasAccessToken();

  const query = useQuery({
    queryKey: AUTH_QUERY_KEYS.currentUser(),
    queryFn: getCurrentUser,
    enabled,
    retry: (failureCount, error) => {
      if (isUnauthorizedError(error)) {
        return false;
      }

      return failureCount < 1;
    },
  });

  useEffect(() => {
    return onUnauthorized(() => {
      clearAuthSession(queryClient);
    });
  }, [queryClient]);

  return query;
}
