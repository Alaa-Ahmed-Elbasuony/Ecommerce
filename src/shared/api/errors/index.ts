export {
  ApiError,
  ConfigurationError,
  isApiError,
  isUnauthorizedError,
  isValidationError,
  type ApiErrorKind,
  type FieldErrors,
} from "@/shared/api/errors/api-error";
export { normalizeAxiosError } from "@/shared/api/errors/normalize-error";
