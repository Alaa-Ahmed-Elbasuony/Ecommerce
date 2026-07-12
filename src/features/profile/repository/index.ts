import { MockProfileRepository } from "@/features/profile/repository/mock-profile.repository";
import {
  HttpProfileRepository,
  type ProfileRepository,
} from "@/features/profile/repository/profile.repository";

export type ProfileDataSource = "mock" | "http";

function resolveProfileDataSource(): ProfileDataSource {
  const source = process.env.NEXT_PUBLIC_PROFILE_DATA_SOURCE;

  if (source === "http") {
    return "http";
  }

  return "mock";
}

export function createProfileRepository(): ProfileRepository {
  const dataSource = resolveProfileDataSource();

  if (dataSource === "http") {
    return new HttpProfileRepository();
  }

  return new MockProfileRepository();
}

export const profileRepository = createProfileRepository();
