"use client";

import { useQuery } from "@tanstack/react-query";

import { productService } from "@/features/products/services";
import {
  WISHLIST_QUERY_KEYS,
  WISHLIST_QUERY_RETRY_COUNT,
  WISHLIST_QUERY_STALE_TIME_MS,
} from "@/features/wishlist/constants";
import { useWishlist } from "@/features/wishlist/hooks/use-wishlist";

export function useWishlistProducts() {
  const wishlistQuery = useWishlist();
  const productIds =
    wishlistQuery.data?.items.map((item) => item.productId) ?? [];

  const productsQuery = useQuery({
    queryKey: [...WISHLIST_QUERY_KEYS.detail(), "products", productIds] as const,
    queryFn: () => productService.getProductsByIds(productIds),
    enabled: wishlistQuery.isSuccess && productIds.length > 0,
    staleTime: WISHLIST_QUERY_STALE_TIME_MS,
    retry: WISHLIST_QUERY_RETRY_COUNT,
  });

  return {
    wishlist: wishlistQuery.data,
    products: productsQuery.data ?? [],
    isLoading: wishlistQuery.isLoading || productsQuery.isLoading,
    isError: wishlistQuery.isError || productsQuery.isError,
    error: wishlistQuery.error ?? productsQuery.error,
    refetch: async () => {
      await wishlistQuery.refetch();
      await productsQuery.refetch();
    },
  };
}
