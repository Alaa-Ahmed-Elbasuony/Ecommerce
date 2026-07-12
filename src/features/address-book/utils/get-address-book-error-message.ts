import { isUnauthorizedError } from "@/shared/api/errors";

import {
  isAddressBookBusinessError,
  isAddressNotFoundError,
} from "@/features/address-book/utils/address-book-errors";

export function getAddressBookErrorMessage(error: unknown): string {
  if (isUnauthorizedError(error)) {
    return "Please sign in to manage your addresses.";
  }

  if (isAddressNotFoundError(error)) {
    return error.message;
  }

  if (isAddressBookBusinessError(error)) {
    return error.message;
  }

  if (error instanceof Error && error.message.length > 0) {
    return error.message;
  }

  return "Something went wrong while loading your addresses. Please try again.";
}
