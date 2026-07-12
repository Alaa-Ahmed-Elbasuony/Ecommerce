import type {
  AvatarUploadApiResponse,
  ChangePasswordApiRequest,
  ProfileApiResponse,
  UpdateProfileApiRequest,
} from "@/features/profile/api/profile-api.types";
import { apiRequest } from "@/shared/api/client/api-request";
import { PROFILE_ENDPOINTS } from "@/shared/api/endpoints/profile.endpoints";

export class HttpProfileApi {
  async getProfile(signal?: AbortSignal): Promise<ProfileApiResponse> {
    return apiRequest<ProfileApiResponse>({
      method: "GET",
      url: PROFILE_ENDPOINTS.profile,
      config: { signal },
    });
  }

  async updateProfile(
    payload: UpdateProfileApiRequest,
    signal?: AbortSignal,
  ): Promise<ProfileApiResponse> {
    return apiRequest<ProfileApiResponse>({
      method: "PATCH",
      url: PROFILE_ENDPOINTS.profile,
      data: payload,
      config: { signal },
    });
  }

  async changePassword(
    payload: ChangePasswordApiRequest,
    signal?: AbortSignal,
  ): Promise<void> {
    await apiRequest<void>({
      method: "PATCH",
      url: PROFILE_ENDPOINTS.password,
      data: payload,
      config: { signal },
    });
  }

  async uploadAvatar(
    file: File,
    signal?: AbortSignal,
  ): Promise<AvatarUploadApiResponse> {
    const formData = new FormData();
    formData.append("avatar", file);

    return apiRequest<AvatarUploadApiResponse>({
      method: "POST",
      url: PROFILE_ENDPOINTS.avatar,
      data: formData,
      config: {
        signal,
        headers: {
          "Content-Type": "multipart/form-data",
        },
      },
    });
  }

  async removeAvatar(signal?: AbortSignal): Promise<void> {
    await apiRequest<void>({
      method: "DELETE",
      url: PROFILE_ENDPOINTS.avatar,
      config: { signal },
    });
  }
}
