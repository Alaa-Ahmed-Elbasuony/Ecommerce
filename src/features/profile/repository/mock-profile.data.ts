import type { ProfileApiResponse } from "@/features/profile/schemas";
import { buildProfileFullName } from "@/features/profile/utils/profile-display";

export const MOCK_PROFILE_SEED: ProfileApiResponse = {
  id: "user-001",
  firstName: "John",
  lastName: "Doe",
  email: "john@example.com",
  phone: "+201234567890",
  avatar: null,
  dateOfBirth: "1999-01-01",
  gender: "male",
  createdAt: "2024-06-15T10:00:00.000Z",
  updatedAt: "2025-01-10T14:30:00.000Z",
};

export const MOCK_PROFILE_DISPLAY_NAME = buildProfileFullName(
  MOCK_PROFILE_SEED.firstName,
  MOCK_PROFILE_SEED.lastName,
);
