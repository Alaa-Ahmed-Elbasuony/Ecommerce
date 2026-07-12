import "server-only";

import type { AxiosInstance } from "axios";

import { getServerEnv } from "@/shared/config/env";
import { createApiClient } from "@/shared/api/client/create-api-client";
import { registerErrorInterceptor } from "@/shared/api/interceptors/response.interceptor";

let serverApiClient: AxiosInstance | null = null;

export function getServerApiClient(): AxiosInstance {
  if (!serverApiClient) {
    serverApiClient = createApiClient(getServerEnv().API_BASE_URL);
    registerErrorInterceptor(serverApiClient);
  }

  return serverApiClient;
}
