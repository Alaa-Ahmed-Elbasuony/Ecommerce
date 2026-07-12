import {
  WISHLIST_MOCK_NETWORK_DELAY_MS,
  WISHLIST_MOCK_STORAGE_KEY,
} from "@/features/wishlist/constants";
import type { WishlistRepository } from "@/features/wishlist/repository/wishlist.repository";
import type {
  Wishlist,
  WishlistItem,
  WishlistToggleResult,
} from "@/features/wishlist/types";
import { mockNetworkDelay } from "@/shared/utils/mock-delay";

function isBrowserEnvironment(): boolean {
  return typeof window !== "undefined";
}

function readStoredItems(): WishlistItem[] {
  if (!isBrowserEnvironment()) {
    return [];
  }

  try {
    const raw = window.localStorage.getItem(WISHLIST_MOCK_STORAGE_KEY);

    if (!raw) {
      return [];
    }

    const parsed: unknown = JSON.parse(raw);

    if (
      !parsed ||
      typeof parsed !== "object" ||
      !("items" in parsed) ||
      !Array.isArray(parsed.items)
    ) {
      return [];
    }

    return parsed.items
      .filter(
        (item): item is WishlistItem =>
          Boolean(item) &&
          typeof item === "object" &&
          "productId" in item &&
          typeof item.productId === "string" &&
          item.productId.length > 0,
      )
      .map((item) => ({ productId: item.productId }));
  } catch {
    return [];
  }
}

function writeStoredItems(items: WishlistItem[]): void {
  if (!isBrowserEnvironment()) {
    return;
  }

  window.localStorage.setItem(
    WISHLIST_MOCK_STORAGE_KEY,
    JSON.stringify({ items }),
  );
}

export class MockWishlistRepository implements WishlistRepository {
  private items: WishlistItem[] = [];

  constructor() {
    this.items = readStoredItems();
  }

  private persist(): void {
    writeStoredItems(this.items);
  }

  private snapshot(): Wishlist {
    return {
      items: this.items.map((item) => ({ productId: item.productId })),
    };
  }

  async getWishlist(): Promise<Wishlist> {
    await mockNetworkDelay(WISHLIST_MOCK_NETWORK_DELAY_MS);
    this.items = readStoredItems();

    return this.snapshot();
  }

  async addToWishlist(productId: string): Promise<void> {
    await mockNetworkDelay(WISHLIST_MOCK_NETWORK_DELAY_MS);
    this.items = readStoredItems();

    if (!this.items.some((item) => item.productId === productId)) {
      this.items = [...this.items, { productId }];
      this.persist();
    }
  }

  async removeFromWishlist(productId: string): Promise<void> {
    await mockNetworkDelay(WISHLIST_MOCK_NETWORK_DELAY_MS);
    this.items = readStoredItems();
    this.items = this.items.filter((item) => item.productId !== productId);
    this.persist();
  }

  async toggleWishlist(productId: string): Promise<WishlistToggleResult> {
    const isWishlisted = await this.isWishlisted(productId);

    if (isWishlisted) {
      await this.removeFromWishlist(productId);

      return {
        productId,
        isWishlisted: false,
      };
    }

    await this.addToWishlist(productId);

    return {
      productId,
      isWishlisted: true,
    };
  }

  async isWishlisted(productId: string): Promise<boolean> {
    await mockNetworkDelay(WISHLIST_MOCK_NETWORK_DELAY_MS);
    this.items = readStoredItems();

    return this.items.some((item) => item.productId === productId);
  }

  async count(): Promise<number> {
    const wishlist = await this.getWishlist();
    return wishlist.items.length;
  }
}
