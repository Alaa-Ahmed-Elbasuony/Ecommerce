export type ReviewBusinessErrorCode =
  | "unauthorized"
  | "forbidden"
  | "review_not_found"
  | "product_not_found"
  | "validation_failed"
  | "load_failed"
  | "create_failed"
  | "update_failed"
  | "delete_failed"
  | "summary_failed";

export class ReviewBusinessError extends Error {
  readonly code: ReviewBusinessErrorCode;

  constructor(code: ReviewBusinessErrorCode, message: string) {
    super(message);
    this.name = "ReviewBusinessError";
    this.code = code;
  }
}

export function isReviewBusinessError(
  error: unknown,
): error is ReviewBusinessError {
  return error instanceof ReviewBusinessError;
}

export function isReviewNotFoundError(
  error: unknown,
): error is ReviewBusinessError {
  return isReviewBusinessError(error) && error.code === "review_not_found";
}

export function isReviewUnauthorizedError(
  error: unknown,
): error is ReviewBusinessError {
  return isReviewBusinessError(error) && error.code === "unauthorized";
}
