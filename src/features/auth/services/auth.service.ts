import { apiRequest } from "@/shared/api/client/api-request";
import { AUTH_ENDPOINTS } from "@/shared/api/endpoints";
import type {
  AuthSession,
  AuthUser,
  ForgotPasswordRequest,
  LoginRequest,
  MessageResponse,
  RefreshTokenRequest,
  RefreshTokenResponse,
  RegisterRequest,
  ResetPasswordRequest,
} from "@/features/auth/types";

export async function login(payload: LoginRequest): Promise<AuthSession> {
  return apiRequest<AuthSession, LoginRequest>({
    method: "POST",
    url: AUTH_ENDPOINTS.login,
    data: payload,
  });
}

export async function register(payload: RegisterRequest): Promise<AuthSession> {
  return apiRequest<AuthSession, RegisterRequest>({
    method: "POST",
    url: AUTH_ENDPOINTS.register,
    data: payload,
  });
}

export async function forgotPassword(
  payload: ForgotPasswordRequest,
): Promise<MessageResponse> {
  return apiRequest<MessageResponse, ForgotPasswordRequest>({
    method: "POST",
    url: AUTH_ENDPOINTS.forgotPassword,
    data: payload,
  });
}

export async function resetPassword(
  payload: ResetPasswordRequest,
): Promise<MessageResponse> {
  return apiRequest<MessageResponse, ResetPasswordRequest>({
    method: "POST",
    url: AUTH_ENDPOINTS.resetPassword,
    data: payload,
  });
}

export async function refreshToken(
  payload: RefreshTokenRequest = {},
): Promise<RefreshTokenResponse> {
  return apiRequest<RefreshTokenResponse, RefreshTokenRequest>({
    method: "POST",
    url: AUTH_ENDPOINTS.refresh,
    data: payload,
  });
}

export async function logout(): Promise<void> {
  await apiRequest<void, Record<string, never>>({
    method: "POST",
    url: AUTH_ENDPOINTS.logout,
    data: {},
  });
}

export async function getCurrentUser(): Promise<AuthUser> {
  return apiRequest<AuthUser>({
    method: "GET",
    url: AUTH_ENDPOINTS.me,
  });
}
