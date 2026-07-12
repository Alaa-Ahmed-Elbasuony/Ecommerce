import type { AxiosError, AxiosInstance } from "axios";
import { isAxiosError } from "axios";

import { normalizeAxiosError } from "@/shared/api/errors";

export function registerErrorInterceptor(client: AxiosInstance) {
  client.interceptors.response.use(
    (response) => response,
    (error: unknown) => {
      if (!isAxiosError(error)) {
        throw error;
      }

      throw normalizeAxiosError(error);
    },
  );
}

export function isAxiosUnauthorizedError(error: AxiosError): boolean {
  return error.response?.status === 401;
}
