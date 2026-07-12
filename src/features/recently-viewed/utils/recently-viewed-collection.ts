import { RECENTLY_VIEWED_MAX_ITEMS } from "@/features/recently-viewed/constants";
import type {
  RecentlyViewedCollection,
  RecentlyViewedItem,
  RecentlyViewedTrackInput,
} from "@/features/recently-viewed/types";
import type { Product } from "@/features/products/types";

export function createRecentlyViewedCollection(
  items: RecentlyViewedItem[],
): RecentlyViewedCollection {
  return {
    items,
    total: items.length,
  };
}

export function createEmptyRecentlyViewedCollection(): RecentlyViewedCollection {
  return createRecentlyViewedCollection([]);
}

export function normalizeRecentlyViewedCollection(
  collection: RecentlyViewedCollection,
): RecentlyViewedCollection {
  const items = collection.items.slice(0, RECENTLY_VIEWED_MAX_ITEMS);

  return {
    items,
    total: items.length,
  };
}

export function createRecentlyViewedItemFromInput(
  input: RecentlyViewedTrackInput,
  viewedAt: string = new Date().toISOString(),
): RecentlyViewedItem {
  return {
    productId: input.productId,
    slug: input.slug,
    title: input.title,
    thumbnail: input.thumbnail,
    price: input.price,
    currency: input.currency,
    viewedAt,
  };
}

export function upsertRecentlyViewedItem(
  collection: RecentlyViewedCollection | undefined,
  input: RecentlyViewedTrackInput,
  viewedAt: string = new Date().toISOString(),
): RecentlyViewedCollection {
  const currentItems = collection?.items ?? [];
  const nextItem = createRecentlyViewedItemFromInput(input, viewedAt);
  const filteredItems = currentItems.filter(
    (item) => item.productId !== input.productId,
  );

  return normalizeRecentlyViewedCollection(
    createRecentlyViewedCollection([nextItem, ...filteredItems]),
  );
}

export function removeRecentlyViewedItem(
  collection: RecentlyViewedCollection | undefined,
  productId: string,
): RecentlyViewedCollection {
  const currentItems = collection?.items ?? [];

  return createRecentlyViewedCollection(
    currentItems.filter((item) => item.productId !== productId),
  );
}

export function clearRecentlyViewedItems(): RecentlyViewedCollection {
  return createEmptyRecentlyViewedCollection();
}

export function excludeRecentlyViewedProduct(
  collection: RecentlyViewedCollection | undefined,
  productId: string,
): RecentlyViewedCollection {
  return removeRecentlyViewedItem(collection, productId);
}

export function getRecentlyViewedCount(
  collection: RecentlyViewedCollection | undefined,
): number {
  return collection?.total ?? 0;
}

export function mapProductToRecentlyViewedTrackInput(
  product: Product,
): RecentlyViewedTrackInput {
  return {
    productId: product.id,
    slug: product.slug,
    title: product.title,
    thumbnail: product.thumbnail,
    price: product.price,
    currency: product.currency,
  };
}
