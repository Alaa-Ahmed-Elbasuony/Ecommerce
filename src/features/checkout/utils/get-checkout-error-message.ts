import { isApiError, isUnauthorizedError } from "@/shared/api/errors";
import { isCartBusinessError } from "@/features/cart/utils";
import { isCheckoutBusinessError } from "@/features/checkout/utils/checkout-errors";

export function getCheckoutErrorMessage(error: unknown): string {
  if (isUnauthorizedError(error)) {
    return "Please sign in to complete checkout.";
  }

  if (isApiError(error) && (error.kind === "network" || error.kind === "timeout")) {
    return "We couldn't reach the server. Please check your connection and try again.";
  }

  if (isCheckoutBusinessError(error) || isCartBusinessError(error)) {
    return error.message;
  }

  if (error instanceof Error && error.message.length > 0) {
    return error.message;
  }

  return "Something went wrong during checkout. Please try again.";
}

export function getCouponErrorMessage(error: unknown): string {
  if (isApiError(error) && (error.kind === "network" || error.kind === "timeout")) {
    return "We couldn't reach the server to validate your coupon. Please check your connection and try again.";
  }

  return getCheckoutErrorMessage(error);
}
