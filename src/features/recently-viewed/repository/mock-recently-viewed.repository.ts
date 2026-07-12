import {
  RECENTLY_VIEWED_MOCK_NETWORK_DELAY_MS,
  RECENTLY_VIEWED_MOCK_STORAGE_KEY,
} from "@/features/recently-viewed/constants";
import type { RecentlyViewedRepository } from "@/features/recently-viewed/repository/recently-viewed.repository";
import { recentlyViewedItemSchema } from "@/features/recently-viewed/schemas";
import type {
  RecentlyViewedCollection,
  RecentlyViewedItem,
  RecentlyViewedTrackInput,
} from "@/features/recently-viewed/types";
import {
  createEmptyRecentlyViewedCollection,
  normalizeRecentlyViewedCollection,
  upsertRecentlyViewedItem,
} from "@/features/recently-viewed/utils";
import { mockNetworkDelay } from "@/shared/utils/mock-delay";

function isBrowserEnvironment(): boolean {
  return typeof window !== "undefined";
}

function parseStoredItem(value: unknown): RecentlyViewedItem | null {
  const parsed = recentlyViewedItemSchema.safeParse(value);

  if (!parsed.success) {
    return null;
  }

  return parsed.data;
}

function readStoredCollection(): RecentlyViewedCollection {
  if (!isBrowserEnvironment()) {
    return createEmptyRecentlyViewedCollection();
  }

  try {
    const raw = window.localStorage.getItem(RECENTLY_VIEWED_MOCK_STORAGE_KEY);

    if (!raw) {
      return createEmptyRecentlyViewedCollection();
    }

    const parsed: unknown = JSON.parse(raw);

    if (
      !parsed ||
      typeof parsed !== "object" ||
      !("items" in parsed) ||
      !Array.isArray(parsed.items)
    ) {
      return createEmptyRecentlyViewedCollection();
    }

    const items = parsed.items
      .map((item) => parseStoredItem(item))
      .filter((item): item is RecentlyViewedItem => item !== null);

    return normalizeRecentlyViewedCollection({
      items,
      total: items.length,
    });
  } catch {
    return createEmptyRecentlyViewedCollection();
  }
}

function writeStoredCollection(collection: RecentlyViewedCollection): void {
  if (!isBrowserEnvironment()) {
    return;
  }

  window.localStorage.setItem(
    RECENTLY_VIEWED_MOCK_STORAGE_KEY,
    JSON.stringify(collection),
  );
}

export class MockRecentlyViewedRepository implements RecentlyViewedRepository {
  private collection: RecentlyViewedCollection =
    createEmptyRecentlyViewedCollection();

  constructor() {
    this.collection = readStoredCollection();
  }

  private persist(collection: RecentlyViewedCollection): RecentlyViewedCollection {
    this.collection = collection;
    writeStoredCollection(collection);

    return collection;
  }

  private refreshFromStorage(): RecentlyViewedCollection {
    this.collection = readStoredCollection();

    return this.collection;
  }

  async getRecentlyViewed(): Promise<RecentlyViewedCollection> {
    await mockNetworkDelay(RECENTLY_VIEWED_MOCK_NETWORK_DELAY_MS);

    return this.refreshFromStorage();
  }

  async addRecentlyViewed(
    product: RecentlyViewedTrackInput,
  ): Promise<RecentlyViewedCollection> {
    await mockNetworkDelay(RECENTLY_VIEWED_MOCK_NETWORK_DELAY_MS);
    const currentCollection = this.refreshFromStorage();
    const nextCollection = upsertRecentlyViewedItem(currentCollection, product);

    return this.persist(nextCollection);
  }

  async removeRecentlyViewed(
    productId: string,
  ): Promise<RecentlyViewedCollection> {
    await mockNetworkDelay(RECENTLY_VIEWED_MOCK_NETWORK_DELAY_MS);
    const currentCollection = this.refreshFromStorage();
    const nextCollection = normalizeRecentlyViewedCollection({
      items: currentCollection.items.filter(
        (item) => item.productId !== productId,
      ),
      total: 0,
    });
    const normalizedCollection = {
      ...nextCollection,
      total: nextCollection.items.length,
    };

    return this.persist(normalizedCollection);
  }

  async clearRecentlyViewed(): Promise<RecentlyViewedCollection> {
    await mockNetworkDelay(RECENTLY_VIEWED_MOCK_NETWORK_DELAY_MS);

    return this.persist(createEmptyRecentlyViewedCollection());
  }
}
