import type { AxiosInstance } from "axios";

import { getClientEnv } from "@/shared/config/env";
import { createApiClient } from "@/shared/api/client/create-api-client";
import { registerInterceptors } from "@/shared/api/interceptors";

let browserApiClient: AxiosInstance | null = null;

export function getBrowserApiClient(): AxiosInstance {
  if (!browserApiClient) {
    browserApiClient = createApiClient(getClientEnv().NEXT_PUBLIC_API_BASE_URL);
    registerInterceptors(browserApiClient);
  }

  return browserApiClient;
}
