import type { InternalAxiosRequestConfig } from "axios";

import { authTokenManager } from "@/shared/api/auth/token-manager";

export type AuthRequestConfig = InternalAxiosRequestConfig & {
  _skipAuth?: boolean;
};

export function registerRequestInterceptor() {
  return (config: AuthRequestConfig) => {
    if (config._skipAuth) {
      delete config.headers.Authorization;
      return config;
    }

    const accessToken = authTokenManager.getAccessToken();

    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }

    return config;
  };
}
