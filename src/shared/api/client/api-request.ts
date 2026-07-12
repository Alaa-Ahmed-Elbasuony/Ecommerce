import type { AxiosInstance } from "axios";

import { getBrowserApiClient } from "@/shared/api/client/browser-api-client";
import type { ApiRequestOptions } from "@/shared/api/types";

export async function apiRequest<TData, TBody = unknown>({
  method,
  url,
  data,
  params,
  config,
}: Omit<ApiRequestOptions<TBody>, "context">): Promise<TData> {
  const client = getBrowserApiClient();
  const response = await client.request<TData>({
    method,
    url,
    data,
    params,
    signal: config?.signal,
    headers: config?.headers,
  });

  return response.data;
}

export function resolveApiClient(): AxiosInstance {
  return getBrowserApiClient();
}
