"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { AUTH_QUERY_KEYS } from "@/features/auth/constants";
import type { AuthUser } from "@/features/auth/types";
import { authTokenManager } from "@/shared/api/auth/token-manager";
import {
  PROFILE_MUTATION_KEYS,
  PROFILE_QUERY_KEYS,
  PROFILE_QUERY_RETRY_COUNT,
  PROFILE_QUERY_STALE_TIME_MS,
} from "@/features/profile/constants";
import { profileService } from "@/features/profile/services";
import type {
  AvatarUploadRequest,
  ChangePasswordRequest,
  Profile,
  ProfileMutationContext,
  UpdateProfileRequest,
} from "@/features/profile/types";
import {
  cancelProfileQueries,
  getProfileSnapshot,
  mergeProfileUpdate,
  setProfileSnapshot,
} from "@/features/profile/utils";
import { isUnauthorizedError } from "@/shared/api/errors";

type UseProfileOptions = {
  enabled?: boolean;
};

function syncAuthUserFromProfile(
  queryClient: ReturnType<typeof useQueryClient>,
  profile: Profile,
): void {
  const authUser: AuthUser = {
    id: profile.id,
    name: profile.fullName,
    email: profile.email,
  };

  queryClient.setQueryData(AUTH_QUERY_KEYS.currentUser(), authUser);
}

async function prepareProfileOptimisticUpdate(
  queryClient: ReturnType<typeof useQueryClient>,
): Promise<ProfileMutationContext> {
  await cancelProfileQueries(queryClient);

  return {
    previousProfile: getProfileSnapshot(queryClient),
  };
}

export function useProfile(options: UseProfileOptions = {}) {
  const { enabled = authTokenManager.hasAccessToken() } = options;

  return useQuery({
    queryKey: PROFILE_QUERY_KEYS.detail(),
    queryFn: () => profileService.getProfile(),
    enabled,
    staleTime: PROFILE_QUERY_STALE_TIME_MS,
    retry: (failureCount, error) => {
      if (isUnauthorizedError(error)) {
        return false;
      }

      return failureCount < PROFILE_QUERY_RETRY_COUNT;
    },
  });
}

export function useUpdateProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: PROFILE_MUTATION_KEYS.update(),
    mutationFn: (input: UpdateProfileRequest) =>
      profileService.updateProfile(input),
    onMutate: async (input) => {
      const context = await prepareProfileOptimisticUpdate(queryClient);
      const optimisticProfile = mergeProfileUpdate(context.previousProfile, {
        firstName: input.firstName,
        lastName: input.lastName,
        email: input.email,
        phone: input.phone,
        dateOfBirth: input.dateOfBirth,
        gender: input.gender,
      });

      if (optimisticProfile) {
        setProfileSnapshot(queryClient, optimisticProfile);
      }

      return context;
    },
    onError: (_error, _variables, context) => {
      if (context?.previousProfile) {
        setProfileSnapshot(queryClient, context.previousProfile);
      }
    },
    onSuccess: (profile) => {
      setProfileSnapshot(queryClient, profile);
      syncAuthUserFromProfile(queryClient, profile);
    },
    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey: PROFILE_QUERY_KEYS.all });
    },
  });
}

export function useChangePassword() {
  return useMutation({
    mutationKey: PROFILE_MUTATION_KEYS.changePassword(),
    mutationFn: (input: ChangePasswordRequest) =>
      profileService.changePassword(input),
  });
}

export function useUploadAvatar() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: PROFILE_MUTATION_KEYS.uploadAvatar(),
    mutationFn: (input: AvatarUploadRequest) =>
      profileService.uploadAvatar(input),
    onMutate: async (input) => {
      const context = await prepareProfileOptimisticUpdate(queryClient);
      const previewUrl = URL.createObjectURL(input.file);
      const optimisticProfile = mergeProfileUpdate(context.previousProfile, {
        avatar: previewUrl,
      });

      if (optimisticProfile) {
        setProfileSnapshot(queryClient, optimisticProfile);
      }

      return {
        ...context,
        optimisticAvatarUrl: previewUrl,
      };
    },
    onError: (_error, _variables, context) => {
      if (context?.optimisticAvatarUrl) {
        URL.revokeObjectURL(context.optimisticAvatarUrl);
      }

      if (context?.previousProfile) {
        setProfileSnapshot(queryClient, context.previousProfile);
      }
    },
    onSuccess: (profile, _variables, context) => {
      if (
        context?.optimisticAvatarUrl &&
        context.optimisticAvatarUrl !== profile.avatar
      ) {
        URL.revokeObjectURL(context.optimisticAvatarUrl);
      }

      setProfileSnapshot(queryClient, profile);
      syncAuthUserFromProfile(queryClient, profile);
    },
    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey: PROFILE_QUERY_KEYS.all });
    },
  });
}

export function useRemoveAvatar() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: PROFILE_MUTATION_KEYS.removeAvatar(),
    mutationFn: () => profileService.removeAvatar(),
    onMutate: async () => {
      const context = await prepareProfileOptimisticUpdate(queryClient);
      const optimisticProfile = mergeProfileUpdate(context.previousProfile, {
        avatar: null,
      });

      if (optimisticProfile) {
        setProfileSnapshot(queryClient, optimisticProfile);
      }

      return context;
    },
    onError: (_error, _variables, context) => {
      if (context?.previousProfile) {
        setProfileSnapshot(queryClient, context.previousProfile);
      }
    },
    onSuccess: (profile) => {
      setProfileSnapshot(queryClient, profile);
      syncAuthUserFromProfile(queryClient, profile);
    },
    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey: PROFILE_QUERY_KEYS.all });
    },
  });
}
