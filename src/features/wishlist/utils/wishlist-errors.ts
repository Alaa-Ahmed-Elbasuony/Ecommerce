import { isUnauthorizedError } from "@/shared/api/errors";

export function getWishlistErrorMessage(error: unknown): string {
  if (isUnauthorizedError(error)) {
    return "Please sign in to manage your wishlist.";
  }

  if (error instanceof Error && error.message.length > 0) {
    return error.message;
  }

  return "Something went wrong while updating your wishlist. Please try again.";
}
