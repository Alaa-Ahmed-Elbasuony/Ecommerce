export type ApiErrorKind =
  | "network"
  | "timeout"
  | "unauthorized"
  | "forbidden"
  | "validation"
  | "not_found"
  | "unexpected";

export type FieldErrors = Record<string, string[]>;

export class ApiError extends Error {
  readonly kind: ApiErrorKind;
  readonly status: number;
  readonly code?: string;
  readonly details?: unknown;
  readonly fieldErrors?: FieldErrors;

  constructor(options: {
    message: string;
    kind: ApiErrorKind;
    status: number;
    code?: string;
    details?: unknown;
    fieldErrors?: FieldErrors;
  }) {
    super(options.message);
    this.name = "ApiError";
    this.kind = options.kind;
    this.status = options.status;
    this.code = options.code;
    this.details = options.details;
    this.fieldErrors = options.fieldErrors;
  }
}

export class ConfigurationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ConfigurationError";
  }
}

export function isApiError(error: unknown): error is ApiError {
  return error instanceof ApiError;
}

export function isUnauthorizedError(error: unknown): boolean {
  return isApiError(error) && error.kind === "unauthorized";
}

export function isValidationError(error: unknown): error is ApiError {
  return isApiError(error) && error.kind === "validation";
}
