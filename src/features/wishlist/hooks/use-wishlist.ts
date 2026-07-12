"use client";

import {
  useIsMutating,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import {
  WISHLIST_MUTATION_KEYS,
  WISHLIST_QUERY_KEYS,
  WISHLIST_QUERY_RETRY_COUNT,
  WISHLIST_QUERY_STALE_TIME_MS,
} from "@/features/wishlist/constants";
import { wishlistService } from "@/features/wishlist/services";
import type { WishlistMutationContext } from "@/features/wishlist/types";
import {
  cancelWishlistQueries,
  createWishlistWithProductAdded,
  createWishlistWithProductRemoved,
  getWishlistCount,
  getWishlistSnapshot,
  setWishlistSnapshot,
} from "@/features/wishlist/utils";
import { authTokenManager } from "@/shared/api/auth/token-manager";
import { isUnauthorizedError } from "@/shared/api/errors";

type UseWishlistOptions = {
  enabled?: boolean;
};

export function useWishlist(options: UseWishlistOptions = {}) {
  const { enabled = authTokenManager.hasAccessToken() } = options;

  return useQuery({
    queryKey: WISHLIST_QUERY_KEYS.detail(),
    queryFn: () => wishlistService.getWishlist(),
    enabled,
    staleTime: WISHLIST_QUERY_STALE_TIME_MS,
    retry: (failureCount, error) => {
      if (isUnauthorizedError(error)) {
        return false;
      }

      return failureCount < WISHLIST_QUERY_RETRY_COUNT;
    },
  });
}

export function useWishlistCount(options: UseWishlistOptions = {}) {
  return useQuery({
    queryKey: WISHLIST_QUERY_KEYS.detail(),
    queryFn: () => wishlistService.getWishlist(),
    enabled: options.enabled ?? authTokenManager.hasAccessToken(),
    staleTime: WISHLIST_QUERY_STALE_TIME_MS,
    retry: WISHLIST_QUERY_RETRY_COUNT,
    select: getWishlistCount,
  });
}

async function prepareWishlistOptimisticUpdate(
  queryClient: ReturnType<typeof useQueryClient>,
): Promise<WishlistMutationContext> {
  await cancelWishlistQueries(queryClient);

  return {
    previousWishlist: getWishlistSnapshot(queryClient),
  };
}

export function useAddToWishlist(productId?: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: productId
      ? WISHLIST_MUTATION_KEYS.add(productId)
      : [...WISHLIST_QUERY_KEYS.all, "add"],
    mutationFn: (requestedProductId: string) =>
      wishlistService.addToWishlist(requestedProductId),
    onMutate: async (requestedProductId) => {
      const context = await prepareWishlistOptimisticUpdate(queryClient);
      const nextWishlist = createWishlistWithProductAdded(
        context.previousWishlist,
        requestedProductId,
      );

      setWishlistSnapshot(queryClient, nextWishlist);

      return context;
    },
    onError: (_error, _productId, context) => {
      if (context?.previousWishlist) {
        setWishlistSnapshot(queryClient, context.previousWishlist);
      }
    },
  });
}

export function useRemoveFromWishlist(productId?: string) {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationKey: productId
      ? WISHLIST_MUTATION_KEYS.remove(productId)
      : [...WISHLIST_QUERY_KEYS.all, "remove"],
    mutationFn: (requestedProductId: string) =>
      wishlistService.removeFromWishlist(requestedProductId),
    onMutate: async (requestedProductId) => {
      const context = await prepareWishlistOptimisticUpdate(queryClient);
      const nextWishlist = createWishlistWithProductRemoved(
        context.previousWishlist,
        requestedProductId,
      );

      setWishlistSnapshot(queryClient, nextWishlist);

      return context;
    },
    onError: (_error, _requestedProductId, context) => {
      if (context?.previousWishlist) {
        setWishlistSnapshot(queryClient, context.previousWishlist);
      }
    },
  });

  const scopedPendingCount = useIsMutating({
    mutationKey: productId
      ? WISHLIST_MUTATION_KEYS.remove(productId)
      : [...WISHLIST_QUERY_KEYS.all, "remove"],
  });

  return {
    ...mutation,
    isPending:
      mutation.isPending || (productId !== undefined && scopedPendingCount > 0),
  };
}

export function useToggleWishlist(productId: string) {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationKey: WISHLIST_MUTATION_KEYS.toggle(productId),
    mutationFn: () => wishlistService.toggleWishlist(productId),
    onMutate: async () => {
      const context = await prepareWishlistOptimisticUpdate(queryClient);
      const isWishlisted =
        context.previousWishlist?.items.some(
          (item) => item.productId === productId,
        ) ?? false;
      const nextWishlist = isWishlisted
        ? createWishlistWithProductRemoved(context.previousWishlist, productId)
        : createWishlistWithProductAdded(context.previousWishlist, productId);

      setWishlistSnapshot(queryClient, nextWishlist);

      return context;
    },
    onSuccess: (result) => {
      const current = getWishlistSnapshot(queryClient);
      const nextWishlist = result.isWishlisted
        ? createWishlistWithProductAdded(current, result.productId)
        : createWishlistWithProductRemoved(current, result.productId);

      setWishlistSnapshot(queryClient, nextWishlist);
    },
    onError: (_error, _variables, context) => {
      if (context?.previousWishlist) {
        setWishlistSnapshot(queryClient, context.previousWishlist);
      }
    },
  });

  const isPending =
    useIsMutating({
      mutationKey: WISHLIST_MUTATION_KEYS.toggle(productId),
    }) > 0;

  return {
    ...mutation,
    isPending: mutation.isPending || isPending,
  };
}

export function useIsProductWishlisted(productId: string) {
  const { data: wishlist } = useWishlist();

  return (
    wishlist?.items.some((item) => item.productId === productId) ?? false
  );
}

export function useIsWishlistMutationPending(productId: string) {
  return (
    useIsMutating({
      mutationKey: WISHLIST_MUTATION_KEYS.toggle(productId),
    }) > 0
  );
}
