import { HttpProfileApi } from "@/features/profile/api/http-profile.api";
import { mapProfileApiResponseToProfile } from "@/features/profile/utils/profile-display";
import {
  avatarUploadApiResponseSchema,
  changePasswordApiRequestSchema,
  profileApiResponseSchema,
  updateProfileApiRequestSchema,
} from "@/features/profile/schemas";
import type {
  AvatarUploadRequest,
  ChangePasswordRequest,
  Profile,
  UpdateProfileRequest,
} from "@/features/profile/types";

export interface ProfileRepository {
  getProfile(): Promise<Profile>;
  updateProfile(input: UpdateProfileRequest): Promise<Profile>;
  changePassword(input: ChangePasswordRequest): Promise<void>;
  uploadAvatar(input: AvatarUploadRequest): Promise<Profile>;
  removeAvatar(): Promise<Profile>;
}

export class HttpProfileRepository implements ProfileRepository {
  constructor(private readonly api: HttpProfileApi = new HttpProfileApi()) {}

  async getProfile(): Promise<Profile> {
    const response = await this.api.getProfile();
    const validated = profileApiResponseSchema.parse(response);
    return mapProfileApiResponseToProfile(validated);
  }

  async updateProfile(input: UpdateProfileRequest): Promise<Profile> {
    const payload = updateProfileApiRequestSchema.parse({
      firstName: input.firstName,
      lastName: input.lastName,
      email: input.email,
      phone: input.phone,
      dateOfBirth: input.dateOfBirth,
      gender: input.gender,
    });
    const response = await this.api.updateProfile(payload);
    const validated = profileApiResponseSchema.parse(response);
    return mapProfileApiResponseToProfile(validated);
  }

  async changePassword(input: ChangePasswordRequest): Promise<void> {
    const payload = changePasswordApiRequestSchema.parse({
      currentPassword: input.currentPassword,
      newPassword: input.newPassword,
    });
    await this.api.changePassword(payload);
  }

  async uploadAvatar(input: AvatarUploadRequest): Promise<Profile> {
    const response = await this.api.uploadAvatar(input.file);
    const validated = avatarUploadApiResponseSchema.parse(response);
    const current = await this.getProfile();

    return {
      ...current,
      avatar: validated.avatar,
      updatedAt: new Date().toISOString(),
    };
  }

  async removeAvatar(): Promise<Profile> {
    await this.api.removeAvatar();
    return this.getProfile();
  }
}
