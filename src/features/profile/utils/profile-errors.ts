export type ProfileBusinessErrorCode =
  | "invalid_profile"
  | "invalid_password"
  | "invalid_avatar"
  | "profile_not_found"
  | "update_failed"
  | "password_change_failed"
  | "avatar_upload_failed";

export class ProfileBusinessError extends Error {
  readonly code: ProfileBusinessErrorCode;

  constructor(code: ProfileBusinessErrorCode, message: string) {
    super(message);
    this.name = "ProfileBusinessError";
    this.code = code;
  }
}

export function isProfileBusinessError(error: unknown): error is ProfileBusinessError {
  return error instanceof ProfileBusinessError;
}

export function isProfileNotFoundError(error: unknown): error is ProfileBusinessError {
  return isProfileBusinessError(error) && error.code === "profile_not_found";
}
