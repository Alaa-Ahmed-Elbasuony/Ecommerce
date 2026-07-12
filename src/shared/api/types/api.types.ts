export type ApiErrorResponse = {
  message: string;
  code?: string;
  details?: unknown;
};

export type ApiSuccessResponse<TData> = {
  data: TData;
};

export type PaginatedResponse<TItem> = {
  data: TItem[];
  meta: {
    page: number;
    pageSize: number;
    totalItems: number;
    totalPages: number;
  };
};

export type ApiRequestConfig = {
  signal?: AbortSignal;
  headers?: Record<string, string>;
};

export type HttpMethod =
  | "GET"
  | "POST"
  | "PUT"
  | "PATCH"
  | "DELETE"
  | "HEAD"
  | "OPTIONS";

export type ApiClientContext = "browser" | "server";

export type ApiRequestOptions<TBody = unknown> = {
  method: HttpMethod;
  url: string;
  data?: TBody;
  params?: Record<string, string | number | boolean | undefined>;
  config?: ApiRequestConfig;
  context?: ApiClientContext;
};
