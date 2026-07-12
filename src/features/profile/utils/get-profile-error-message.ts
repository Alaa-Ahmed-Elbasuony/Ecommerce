import { isUnauthorizedError } from "@/shared/api/errors";

import {
  isProfileBusinessError,
  isProfileNotFoundError,
} from "@/features/profile/utils/profile-errors";

export function getProfileErrorMessage(error: unknown): string {
  if (isUnauthorizedError(error)) {
    return "Please sign in to view your profile.";
  }

  if (isProfileNotFoundError(error)) {
    return error.message;
  }

  if (isProfileBusinessError(error)) {
    return error.message;
  }

  if (error instanceof Error && error.message.length > 0) {
    return error.message;
  }

  return "Something went wrong while loading your profile. Please try again.";
}
