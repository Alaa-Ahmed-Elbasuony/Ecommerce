import type { QueryClient } from "@tanstack/react-query";

import { WISHLIST_QUERY_KEYS } from "@/features/wishlist/constants";
import type { Wishlist } from "@/features/wishlist/types";

export function getWishlistCount(wishlist: Wishlist | undefined): number {
  return wishlist?.items.length ?? 0;
}

export function isProductWishlisted(
  wishlist: Wishlist | undefined,
  productId: string,
): boolean {
  return (
    wishlist?.items.some((item) => item.productId === productId) ?? false
  );
}

export function createWishlistWithProductAdded(
  wishlist: Wishlist | undefined,
  productId: string,
): Wishlist {
  const currentItems = wishlist?.items ?? [];

  if (currentItems.some((item) => item.productId === productId)) {
    return { items: currentItems };
  }

  return {
    items: [...currentItems, { productId }],
  };
}

export function createWishlistWithProductRemoved(
  wishlist: Wishlist | undefined,
  productId: string,
): Wishlist {
  const currentItems = wishlist?.items ?? [];

  return {
    items: currentItems.filter((item) => item.productId !== productId),
  };
}

export function getWishlistSnapshot(
  queryClient: QueryClient,
): Wishlist | undefined {
  return queryClient.getQueryData<Wishlist>(WISHLIST_QUERY_KEYS.detail());
}

export function setWishlistSnapshot(
  queryClient: QueryClient,
  wishlist: Wishlist,
): void {
  queryClient.setQueryData(WISHLIST_QUERY_KEYS.detail(), wishlist);
}

export async function cancelWishlistQueries(
  queryClient: QueryClient,
): Promise<void> {
  await queryClient.cancelQueries({ queryKey: WISHLIST_QUERY_KEYS.all });
}
