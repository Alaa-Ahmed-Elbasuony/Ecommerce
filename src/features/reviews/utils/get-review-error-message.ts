import { isUnauthorizedError } from "@/shared/api/errors";

import {
  isReviewBusinessError,
  isReviewNotFoundError,
  isReviewUnauthorizedError,
} from "@/features/reviews/utils/review-errors";

export function getReviewErrorMessage(error: unknown): string {
  if (isUnauthorizedError(error) || isReviewUnauthorizedError(error)) {
    return "Please sign in to manage reviews.";
  }

  if (isReviewNotFoundError(error)) {
    return error.message;
  }

  if (isReviewBusinessError(error)) {
    return error.message;
  }

  if (error instanceof Error && error.message.length > 0) {
    return error.message;
  }

  return "Something went wrong while loading reviews. Please try again.";
}
