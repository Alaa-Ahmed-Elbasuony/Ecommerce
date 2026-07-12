import type { QueryClient } from "@tanstack/react-query";

import { RECENTLY_VIEWED_QUERY_KEYS } from "@/features/recently-viewed/constants";
import type {
  RecentlyViewedCollection,
  RecentlyViewedTrackInput,
} from "@/features/recently-viewed/types";
import {
  clearRecentlyViewedItems,
  removeRecentlyViewedItem,
  upsertRecentlyViewedItem,
} from "@/features/recently-viewed/utils/recently-viewed-collection";

export function getRecentlyViewedSnapshot(
  queryClient: QueryClient,
): RecentlyViewedCollection | undefined {
  return queryClient.getQueryData<RecentlyViewedCollection>(
    RECENTLY_VIEWED_QUERY_KEYS.list(),
  );
}

export function setRecentlyViewedSnapshot(
  queryClient: QueryClient,
  collection: RecentlyViewedCollection,
): void {
  queryClient.setQueryData(RECENTLY_VIEWED_QUERY_KEYS.list(), collection);
}

export async function cancelRecentlyViewedQueries(
  queryClient: QueryClient,
): Promise<void> {
  await queryClient.cancelQueries({
    queryKey: RECENTLY_VIEWED_QUERY_KEYS.all,
  });
}

export function createRecentlyViewedWithTrackedProduct(
  collection: RecentlyViewedCollection | undefined,
  input: RecentlyViewedTrackInput,
): RecentlyViewedCollection {
  return upsertRecentlyViewedItem(collection, input);
}

export function createRecentlyViewedWithRemovedProduct(
  collection: RecentlyViewedCollection | undefined,
  productId: string,
): RecentlyViewedCollection {
  return removeRecentlyViewedItem(collection, productId);
}

export function createRecentlyViewedCleared(): RecentlyViewedCollection {
  return clearRecentlyViewedItems();
}
