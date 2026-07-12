import { isUnauthorizedError } from "@/shared/api/errors";

import { isCartBusinessError } from "@/features/cart/utils/cart-errors";

export function getCartErrorMessage(error: unknown): string {
  if (isUnauthorizedError(error)) {
    return "Please sign in to manage your cart.";
  }

  if (isCartBusinessError(error)) {
    return error.message;
  }

  if (error instanceof Error && error.message.length > 0) {
    return error.message;
  }

  return "Something went wrong while updating your cart. Please try again.";
}
