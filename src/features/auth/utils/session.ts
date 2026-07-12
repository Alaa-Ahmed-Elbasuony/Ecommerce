import { useQueryClient } from "@tanstack/react-query";

import { AUTH_QUERY_KEYS } from "@/features/auth/constants";
import { authTokenManager } from "@/shared/api/auth/token-manager";
import type { AuthSession, AuthUser } from "@/features/auth/types";

export function persistAuthSession(session: AuthSession) {
  authTokenManager.setTokens(
    session.accessToken,
    session.expiresIn,
    session.refreshToken ?? null,
  );
}

export function clearAuthSession(queryClient: ReturnType<typeof useQueryClient>) {
  authTokenManager.clear();
  queryClient.setQueryData<AuthUser | null>(AUTH_QUERY_KEYS.currentUser(), null);
  queryClient.removeQueries({ queryKey: AUTH_QUERY_KEYS.all });
}

export function seedCurrentUser(
  queryClient: ReturnType<typeof useQueryClient>,
  user: AuthUser,
) {
  queryClient.setQueryData(AUTH_QUERY_KEYS.currentUser(), user);
}
