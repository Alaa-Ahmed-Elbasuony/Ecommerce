import "server-only";

import { getServerApiClient } from "@/shared/api/client/server-api-client";
import type { ApiRequestOptions } from "@/shared/api/types";

export async function apiRequestServer<TData, TBody = unknown>({
  method,
  url,
  data,
  params,
  config,
}: Omit<ApiRequestOptions<TBody>, "context">): Promise<TData> {
  const client = getServerApiClient();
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
