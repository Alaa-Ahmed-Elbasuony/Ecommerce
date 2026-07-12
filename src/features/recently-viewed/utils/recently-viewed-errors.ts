import { isUnauthorizedError } from "@/shared/api/errors";

export function getRecentlyViewedErrorMessage(error: unknown): string {
  if (isUnauthorizedError(error)) {
    return "Please sign in to manage your recently viewed products.";
  }

  if (error instanceof Error && error.message.length > 0) {
    return error.message;
  }

  return "Something went wrong while updating your recently viewed products. Please try again.";
}
