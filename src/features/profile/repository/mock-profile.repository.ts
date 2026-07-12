import {
  PROFILE_MOCK_NETWORK_DELAY_MS,
  PROFILE_MOCK_STORAGE_KEY,
} from "@/features/profile/constants";
import {
  MOCK_PROFILE_SEED,
} from "@/features/profile/repository/mock-profile.data";
import type { ProfileRepository } from "@/features/profile/repository/profile.repository";
import type { ProfileApiResponse } from "@/features/profile/schemas";
import type {
  AvatarUploadRequest,
  ChangePasswordRequest,
  Profile,
  UpdateProfileRequest,
} from "@/features/profile/types";
import { buildProfileFullName, mapProfileApiResponseToProfile } from "@/features/profile/utils/profile-display";
import { ProfileBusinessError } from "@/features/profile/utils/profile-errors";

import { mockNetworkDelay } from "@/shared/utils/mock-delay";

const MOCK_CURRENT_PASSWORD = "Password123!";

function isBrowserEnvironment(): boolean {
  return typeof window !== "undefined";
}

function readStoredProfile(): ProfileApiResponse {
  if (!isBrowserEnvironment()) {
    return { ...MOCK_PROFILE_SEED };
  }

  try {
    const raw = window.localStorage.getItem(PROFILE_MOCK_STORAGE_KEY);

    if (!raw) {
      return { ...MOCK_PROFILE_SEED };
    }

    const parsed: unknown = JSON.parse(raw);

    if (
      !parsed ||
      typeof parsed !== "object" ||
      !("id" in parsed) ||
      typeof parsed.id !== "string" ||
      !("email" in parsed) ||
      typeof parsed.email !== "string"
    ) {
      return { ...MOCK_PROFILE_SEED };
    }

    return parsed as ProfileApiResponse;
  } catch {
    return { ...MOCK_PROFILE_SEED };
  }
}

function writeStoredProfile(profile: ProfileApiResponse): void {
  if (!isBrowserEnvironment()) {
    return;
  }

  window.localStorage.setItem(PROFILE_MOCK_STORAGE_KEY, JSON.stringify(profile));
}

function toProfile(apiProfile: ProfileApiResponse): Profile {
  return mapProfileApiResponseToProfile(apiProfile);
}

function updateStoredProfile(
  updates: Partial<ProfileApiResponse>,
): Profile {
  const current = readStoredProfile();
  const firstName = updates.firstName ?? current.firstName;
  const lastName = updates.lastName ?? current.lastName;
  const nextProfile: ProfileApiResponse = {
    ...current,
    ...updates,
    firstName,
    lastName,
    updatedAt: new Date().toISOString(),
  };

  writeStoredProfile(nextProfile);
  return toProfile(nextProfile);
}

export class MockProfileRepository implements ProfileRepository {
  async getProfile(): Promise<Profile> {
    await mockNetworkDelay(PROFILE_MOCK_NETWORK_DELAY_MS);

    const profile = readStoredProfile();

    if (!profile.id) {
      throw new ProfileBusinessError(
        "profile_not_found",
        "Profile not found for the current account.",
      );
    }

    return toProfile(profile);
  }

  async updateProfile(input: UpdateProfileRequest): Promise<Profile> {
    await mockNetworkDelay(PROFILE_MOCK_NETWORK_DELAY_MS);

    return updateStoredProfile({
      firstName: input.firstName,
      lastName: input.lastName,
      email: input.email,
      phone: input.phone,
      dateOfBirth: input.dateOfBirth,
      gender: input.gender,
    });
  }

  async changePassword(input: ChangePasswordRequest): Promise<void> {
    await mockNetworkDelay(PROFILE_MOCK_NETWORK_DELAY_MS);

    if (input.currentPassword !== MOCK_CURRENT_PASSWORD) {
      throw new ProfileBusinessError(
        "invalid_password",
        "Current password is incorrect.",
      );
    }

    if (input.newPassword === input.currentPassword) {
      throw new ProfileBusinessError(
        "invalid_password",
        "New password must be different from your current password.",
      );
    }
  }

  async uploadAvatar(input: AvatarUploadRequest): Promise<Profile> {
    await mockNetworkDelay(PROFILE_MOCK_NETWORK_DELAY_MS);

    const objectUrl = URL.createObjectURL(input.file);
    const current = readStoredProfile();

    return updateStoredProfile({
      avatar: objectUrl,
      firstName: current.firstName,
      lastName: current.lastName,
    });
  }

  async removeAvatar(): Promise<Profile> {
    await mockNetworkDelay(PROFILE_MOCK_NETWORK_DELAY_MS);

    const current = readStoredProfile();

    return updateStoredProfile({
      avatar: null,
      firstName: current.firstName,
      lastName: current.lastName,
    });
  }
}

export function resetMockProfile(): Profile {
  writeStoredProfile({ ...MOCK_PROFILE_SEED });
  return toProfile(MOCK_PROFILE_SEED);
}

export function getMockProfileDisplayName(): string {
  const profile = readStoredProfile();
  return buildProfileFullName(profile.firstName, profile.lastName);
}
