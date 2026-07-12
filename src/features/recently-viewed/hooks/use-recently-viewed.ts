"use client";

import {
  useIsMutating,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import {
  RECENTLY_VIEWED_MUTATION_KEYS,
  RECENTLY_VIEWED_QUERY_KEYS,
  RECENTLY_VIEWED_QUERY_RETRY_COUNT,
  RECENTLY_VIEWED_QUERY_STALE_TIME_MS,
} from "@/features/recently-viewed/constants";
import { recentlyViewedService } from "@/features/recently-viewed/services";
import type {
  RecentlyViewedMutationContext,
  RecentlyViewedTrackInput,
} from "@/features/recently-viewed/types";
import {
  cancelRecentlyViewedQueries,
  createRecentlyViewedCleared,
  createRecentlyViewedWithRemovedProduct,
  createRecentlyViewedWithTrackedProduct,
  getRecentlyViewedSnapshot,
  setRecentlyViewedSnapshot,
} from "@/features/recently-viewed/utils";
import { isUnauthorizedError } from "@/shared/api/errors";

type UseRecentlyViewedOptions = {
  enabled?: boolean;
};

export function useRecentlyViewed(options: UseRecentlyViewedOptions = {}) {
  const { enabled = true } = options;

  return useQuery({
    queryKey: RECENTLY_VIEWED_QUERY_KEYS.list(),
    queryFn: () => recentlyViewedService.getRecentlyViewed(),
    enabled,
    staleTime: RECENTLY_VIEWED_QUERY_STALE_TIME_MS,
    retry: (failureCount, error) => {
      if (isUnauthorizedError(error)) {
        return false;
      }

      return failureCount < RECENTLY_VIEWED_QUERY_RETRY_COUNT;
    },
  });
}

async function prepareRecentlyViewedOptimisticUpdate(
  queryClient: ReturnType<typeof useQueryClient>,
): Promise<RecentlyViewedMutationContext> {
  await cancelRecentlyViewedQueries(queryClient);

  return {
    previousCollection: getRecentlyViewedSnapshot(queryClient),
  };
}

export function useTrackRecentlyViewed(productId?: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: productId
      ? RECENTLY_VIEWED_MUTATION_KEYS.track(productId)
      : [...RECENTLY_VIEWED_QUERY_KEYS.all, "track"],
    mutationFn: (input: RecentlyViewedTrackInput) =>
      recentlyViewedService.addRecentlyViewed(input),
    onMutate: async (input) => {
      const context = await prepareRecentlyViewedOptimisticUpdate(queryClient);
      const nextCollection = createRecentlyViewedWithTrackedProduct(
        context.previousCollection,
        input,
      );

      setRecentlyViewedSnapshot(queryClient, nextCollection);

      return context;
    },
    onError: (_error, _input, context) => {
      if (context?.previousCollection) {
        setRecentlyViewedSnapshot(queryClient, context.previousCollection);
      }
    },
    onSettled: () => {
      void queryClient.invalidateQueries({
        queryKey: RECENTLY_VIEWED_QUERY_KEYS.all,
      });
    },
  });
}

export function useRemoveRecentlyViewed(productId?: string) {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationKey: productId
      ? RECENTLY_VIEWED_MUTATION_KEYS.remove(productId)
      : [...RECENTLY_VIEWED_QUERY_KEYS.all, "remove"],
    mutationFn: (requestedProductId: string) =>
      recentlyViewedService.removeRecentlyViewed(requestedProductId),
    onMutate: async (requestedProductId) => {
      const context = await prepareRecentlyViewedOptimisticUpdate(queryClient);
      const nextCollection = createRecentlyViewedWithRemovedProduct(
        context.previousCollection,
        requestedProductId,
      );

      setRecentlyViewedSnapshot(queryClient, nextCollection);

      return context;
    },
    onError: (_error, _requestedProductId, context) => {
      if (context?.previousCollection) {
        setRecentlyViewedSnapshot(queryClient, context.previousCollection);
      }
    },
    onSettled: () => {
      void queryClient.invalidateQueries({
        queryKey: RECENTLY_VIEWED_QUERY_KEYS.all,
      });
    },
  });

  const scopedPendingCount = useIsMutating({
    mutationKey: productId
      ? RECENTLY_VIEWED_MUTATION_KEYS.remove(productId)
      : [...RECENTLY_VIEWED_QUERY_KEYS.all, "remove"],
  });

  return {
    ...mutation,
    isPending:
      mutation.isPending || (productId !== undefined && scopedPendingCount > 0),
  };
}

export function useClearRecentlyViewed() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: RECENTLY_VIEWED_MUTATION_KEYS.clear(),
    mutationFn: () => recentlyViewedService.clearRecentlyViewed(),
    onMutate: async () => {
      const context = await prepareRecentlyViewedOptimisticUpdate(queryClient);
      const nextCollection = createRecentlyViewedCleared();

      setRecentlyViewedSnapshot(queryClient, nextCollection);

      return context;
    },
    onError: (_error, _variables, context) => {
      if (context?.previousCollection) {
        setRecentlyViewedSnapshot(queryClient, context.previousCollection);
      }
    },
    onSettled: () => {
      void queryClient.invalidateQueries({
        queryKey: RECENTLY_VIEWED_QUERY_KEYS.all,
      });
    },
  });
}
