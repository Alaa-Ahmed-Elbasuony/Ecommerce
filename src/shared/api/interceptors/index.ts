import type {
  AxiosError,
  AxiosInstance,
} from "axios";
import { isAxiosError } from "axios";

import { emitUnauthorized } from "@/shared/api/auth/auth-events";
import { authTokenManager } from "@/shared/api/auth/token-manager";
import { AUTH_ENDPOINTS } from "@/shared/api/endpoints";
import { normalizeAxiosError } from "@/shared/api/errors";
import {
  registerRequestInterceptor,
  type AuthRequestConfig,
} from "@/shared/api/interceptors/request.interceptor";
import { isAxiosUnauthorizedError } from "@/shared/api/interceptors/response.interceptor";

type RetryableRequestConfig = AuthRequestConfig & {
  _retry?: boolean;
};

type RefreshTokenResponse = {
  accessToken: string;
  expiresIn: number;
};

let refreshPromise: Promise<string> | null = null;
const refreshSubscribers: Array<(accessToken: string) => void> = [];

function subscribeTokenRefresh(callback: (accessToken: string) => void) {
  refreshSubscribers.push(callback);
}

function notifyTokenRefresh(accessToken: string) {
  for (const callback of refreshSubscribers) {
    callback(accessToken);
  }

  refreshSubscribers.length = 0;
}

function isAuthEndpoint(url: string | undefined): boolean {
  if (!url) {
    return false;
  }

  return Object.values(AUTH_ENDPOINTS).some((endpoint) => url.includes(endpoint));
}

async function performTokenRefresh(client: AxiosInstance): Promise<string> {
  const refreshToken = authTokenManager.getRefreshToken();
  const payload = refreshToken ? { refreshToken } : {};

  const response = await client.post<RefreshTokenResponse>(
    AUTH_ENDPOINTS.refresh,
    payload,
    {
      _skipAuth: true,
    } as AuthRequestConfig,
  );

  authTokenManager.setTokens(response.data.accessToken, response.data.expiresIn);
  return response.data.accessToken;
}

function waitForTokenRefresh(
  client: AxiosInstance,
  originalRequest: RetryableRequestConfig,
) {
  return new Promise((resolve, reject) => {
    subscribeTokenRefresh((accessToken) => {
      originalRequest.headers.Authorization = `Bearer ${accessToken}`;
      resolve(client(originalRequest));
    });

    refreshPromise?.catch(reject);
  });
}

async function handleUnauthorized(
  client: AxiosInstance,
  axiosError: AxiosError,
  originalRequest: RetryableRequestConfig,
) {
  if (refreshPromise) {
    return waitForTokenRefresh(client, originalRequest);
  }

  originalRequest._retry = true;

  refreshPromise = performTokenRefresh(client)
    .then((accessToken) => {
      notifyTokenRefresh(accessToken);
      return accessToken;
    })
    .catch((refreshError) => {
      authTokenManager.clear();
      emitUnauthorized();
      throw refreshError;
    })
    .finally(() => {
      refreshPromise = null;
    });

  const accessToken = await refreshPromise;
  originalRequest.headers.Authorization = `Bearer ${accessToken}`;
  return client(originalRequest);
}

export function registerRefreshInterceptor(client: AxiosInstance) {
  client.interceptors.response.use(
    (response) => response,
    async (error: unknown) => {
      if (!isAxiosError(error)) {
        throw error;
      }

      const axiosError = error;
      const originalRequest = axiosError.config as RetryableRequestConfig | undefined;

      if (
        originalRequest &&
        !originalRequest._retry &&
        isAxiosUnauthorizedError(axiosError) &&
        !isAuthEndpoint(originalRequest.url)
      ) {
        try {
          return await handleUnauthorized(client, axiosError, originalRequest);
        } catch (refreshError) {
          throw normalizeAxiosError(refreshError);
        }
      }

      throw normalizeAxiosError(axiosError);
    },
  );
}

export function registerInterceptors(client: AxiosInstance) {
  client.interceptors.request.use(registerRequestInterceptor());
  registerRefreshInterceptor(client);
}

export { registerRequestInterceptor } from "@/shared/api/interceptors/request.interceptor";
export { isAxiosUnauthorizedError } from "@/shared/api/interceptors/response.interceptor";
