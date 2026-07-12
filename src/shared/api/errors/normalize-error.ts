import { isAxiosError } from "axios";

import {
  ApiError,
  type ApiErrorKind,
  type FieldErrors,
} from "@/shared/api/errors/api-error";
import type { ApiErrorResponse } from "@/shared/api/types";

function getErrorPayload(data: unknown): ApiErrorResponse | undefined {
  if (!data || typeof data !== "object") {
    return undefined;
  }

  const payload = data as Partial<ApiErrorResponse>;

  if (typeof payload.message !== "string") {
    return undefined;
  }

  return {
    message: payload.message,
    code: payload.code,
    details: payload.details,
  };
}

function extractFieldErrors(details: unknown): FieldErrors | undefined {
  if (!details || typeof details !== "object") {
    return undefined;
  }

  const record = details as Record<string, unknown>;
  const fieldErrors: FieldErrors = {};

  for (const [field, value] of Object.entries(record)) {
    if (typeof value === "string") {
      fieldErrors[field] = [value];
      continue;
    }

    if (Array.isArray(value) && value.every((item) => typeof item === "string")) {
      fieldErrors[field] = value;
    }
  }

  return Object.keys(fieldErrors).length > 0 ? fieldErrors : undefined;
}

function resolveErrorKind(status: number, fieldErrors?: FieldErrors): ApiErrorKind {
  if (status === 401) {
    return "unauthorized";
  }

  if (status === 403) {
    return "forbidden";
  }

  if (status === 404) {
    return "not_found";
  }

  if (status === 422 || fieldErrors) {
    return "validation";
  }

  return "unexpected";
}

export function normalizeAxiosError(error: unknown): ApiError {
  if (!isAxiosError(error)) {
    return new ApiError({
      message: error instanceof Error ? error.message : "An unexpected error occurred",
      kind: "unexpected",
      status: 500,
    });
  }

  if (error.code === "ECONNABORTED") {
    return new ApiError({
      message: "The request timed out. Please try again.",
      kind: "timeout",
      status: 408,
    });
  }

  if (!error.response) {
    return new ApiError({
      message: "Unable to reach the server. Check your connection and try again.",
      kind: "network",
      status: 0,
    });
  }

  const payload = getErrorPayload(error.response.data);
  const fieldErrors = extractFieldErrors(payload?.details);
  const status = error.response.status;
  const kind = resolveErrorKind(status, fieldErrors);
  const message =
    payload?.message ??
    (kind === "unauthorized"
      ? "Your session has expired. Please sign in again."
      : kind === "forbidden"
        ? "You do not have permission to perform this action."
        : "Request failed");

  return new ApiError({
    message,
    kind,
    status,
    code: payload?.code,
    details: payload?.details,
    fieldErrors,
  });
}
