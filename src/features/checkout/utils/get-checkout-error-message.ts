import { isUnauthorizedError } from "@/shared/api/errors";

import { isCheckoutBusinessError } from "@/features/checkout/utils/checkout-errors";

export function getCheckoutErrorMessage(error: unknown): string {
  if (isUnauthorizedError(error)) {
    return "Please sign in to complete checkout.";
  }

  if (isCheckoutBusinessError(error)) {
    return error.message;
  }

  if (error instanceof Error && error.message.length > 0) {
    return error.message;
  }

  return "Something went wrong during checkout. Please try again.";
}
