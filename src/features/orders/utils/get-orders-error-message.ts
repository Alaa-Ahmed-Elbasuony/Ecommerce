import { isUnauthorizedError } from "@/shared/api/errors";

import {
  isOrderNotFoundError,
  isOrdersBusinessError,
} from "@/features/orders/utils/order-errors";

export function getOrdersErrorMessage(error: unknown): string {
  if (isUnauthorizedError(error)) {
    return "Please sign in to view your orders.";
  }

  if (isOrderNotFoundError(error)) {
    return error.message;
  }

  if (isOrdersBusinessError(error)) {
    return error.message;
  }

  if (error instanceof Error && error.message.length > 0) {
    return error.message;
  }

  return "Something went wrong while loading your orders. Please try again.";
}
