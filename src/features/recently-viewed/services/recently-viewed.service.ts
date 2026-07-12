import { recentlyViewedRepository } from "@/features/recently-viewed/repository";
import {
  recentlyViewedProductIdSchema,
  recentlyViewedTrackInputSchema,
} from "@/features/recently-viewed/schemas";
import type {
  RecentlyViewedCollection,
  RecentlyViewedTrackInput,
} from "@/features/recently-viewed/types";

export class RecentlyViewedService {
  constructor(
    private readonly repository = recentlyViewedRepository,
  ) {}

  async getRecentlyViewed(): Promise<RecentlyViewedCollection> {
    return this.repository.getRecentlyViewed();
  }

  async addRecentlyViewed(
    product: RecentlyViewedTrackInput,
  ): Promise<RecentlyViewedCollection> {
    const validatedProduct = recentlyViewedTrackInputSchema.parse(product);

    return this.repository.addRecentlyViewed(validatedProduct);
  }

  async removeRecentlyViewed(
    productId: string,
  ): Promise<RecentlyViewedCollection> {
    const validatedProductId = recentlyViewedProductIdSchema.parse(productId);

    return this.repository.removeRecentlyViewed(validatedProductId);
  }

  async clearRecentlyViewed(): Promise<RecentlyViewedCollection> {
    return this.repository.clearRecentlyViewed();
  }
}

export const recentlyViewedService = new RecentlyViewedService();
