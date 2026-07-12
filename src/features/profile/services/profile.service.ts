import { profileRepository } from "@/features/profile/repository";
import {
  changePasswordRequestSchema,
  updateProfileRequestSchema,
} from "@/features/profile/schemas";
import type {
  AvatarUploadRequest,
  ChangePasswordRequest,
  Profile,
  UpdateProfileRequest,
} from "@/features/profile/types";
import { validateAvatarFile } from "@/features/profile/utils/avatar-validation";
import { ProfileBusinessError } from "@/features/profile/utils/profile-errors";

export class ProfileService {
  constructor(private readonly repository = profileRepository) {}

  async getProfile(): Promise<Profile> {
    try {
      return await this.repository.getProfile();
    } catch (error) {
      if (error instanceof ProfileBusinessError) {
        throw error;
      }

      throw new ProfileBusinessError(
        "profile_not_found",
        "Unable to load your profile right now. Please try again.",
      );
    }
  }

  async updateProfile(input: UpdateProfileRequest): Promise<Profile> {
    const validated = updateProfileRequestSchema.parse(input);

    try {
      return await this.repository.updateProfile({
        ...validated,
        dateOfBirth: validated.dateOfBirth,
        gender: validated.gender,
      });
    } catch (error) {
      if (error instanceof ProfileBusinessError) {
        throw error;
      }

      throw new ProfileBusinessError(
        "update_failed",
        "Unable to update your profile right now. Please try again.",
      );
    }
  }

  async changePassword(input: ChangePasswordRequest): Promise<void> {
    const validated = changePasswordRequestSchema.parse(input);

    try {
      await this.repository.changePassword({
        currentPassword: validated.currentPassword,
        newPassword: validated.newPassword,
        confirmPassword: validated.confirmPassword,
      });
    } catch (error) {
      if (error instanceof ProfileBusinessError) {
        throw error;
      }

      throw new ProfileBusinessError(
        "password_change_failed",
        "Unable to change your password right now. Please try again.",
      );
    }
  }

  async uploadAvatar(input: AvatarUploadRequest): Promise<Profile> {
    validateAvatarFile(input.file);

    try {
      return await this.repository.uploadAvatar(input);
    } catch (error) {
      if (error instanceof ProfileBusinessError) {
        throw error;
      }

      throw new ProfileBusinessError(
        "avatar_upload_failed",
        "Unable to upload your profile photo right now. Please try again.",
      );
    }
  }

  async removeAvatar(): Promise<Profile> {
    try {
      return await this.repository.removeAvatar();
    } catch (error) {
      if (error instanceof ProfileBusinessError) {
        throw error;
      }

      throw new ProfileBusinessError(
        "avatar_upload_failed",
        "Unable to remove your profile photo right now. Please try again.",
      );
    }
  }
}

export const profileService = new ProfileService();
