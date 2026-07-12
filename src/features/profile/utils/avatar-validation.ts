import {
  PROFILE_AVATAR_ACCEPTED_TYPES,
  PROFILE_AVATAR_MAX_SIZE_BYTES,
} from "@/features/profile/constants";
import { ProfileBusinessError } from "@/features/profile/utils/profile-errors";

export function validateAvatarFile(file: File): void {
  if (!PROFILE_AVATAR_ACCEPTED_TYPES.includes(file.type as (typeof PROFILE_AVATAR_ACCEPTED_TYPES)[number])) {
    throw new ProfileBusinessError(
      "invalid_avatar",
      "Please upload a JPEG, PNG, or WebP image.",
    );
  }

  if (file.size > PROFILE_AVATAR_MAX_SIZE_BYTES) {
    throw new ProfileBusinessError(
      "invalid_avatar",
      "Image must be 5 MB or smaller.",
    );
  }
}

export function getAvatarAcceptAttribute(): string {
  return PROFILE_AVATAR_ACCEPTED_TYPES.join(",");
}
