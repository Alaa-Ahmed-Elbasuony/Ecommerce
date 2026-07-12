import type { QueryClient } from "@tanstack/react-query";

import { PROFILE_QUERY_KEYS } from "@/features/profile/constants";
import type { Profile } from "@/features/profile/types";

export function getProfileSnapshot(
  queryClient: QueryClient,
): Profile | undefined {
  return queryClient.getQueryData<Profile>(PROFILE_QUERY_KEYS.detail());
}

export function setProfileSnapshot(
  queryClient: QueryClient,
  profile: Profile | undefined,
): void {
  queryClient.setQueryData(PROFILE_QUERY_KEYS.detail(), profile);
}

export async function cancelProfileQueries(
  queryClient: QueryClient,
): Promise<void> {
  await queryClient.cancelQueries({ queryKey: PROFILE_QUERY_KEYS.all });
}

export function mergeProfileUpdate(
  current: Profile | undefined,
  updates: Partial<Profile>,
): Profile | undefined {
  if (!current) {
    return current;
  }

  const firstName = updates.firstName ?? current.firstName;
  const lastName = updates.lastName ?? current.lastName;

  return {
    ...current,
    ...updates,
    firstName,
    lastName,
    fullName: `${firstName} ${lastName}`.trim(),
    updatedAt: updates.updatedAt ?? new Date().toISOString(),
  };
}
