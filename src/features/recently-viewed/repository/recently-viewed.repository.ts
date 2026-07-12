import { HttpRecentlyViewedApi } from "@/features/recently-viewed/api/http-recently-viewed.api";
import {
  recentlyViewedApiResponseSchema,
  recentlyViewedTrackRequestSchema,
} from "@/features/recently-viewed/schemas";
import type {
  RecentlyViewedCollection,
  RecentlyViewedTrackInput,
} from "@/features/recently-viewed/types";
import { normalizeRecentlyViewedCollection } from "@/features/recently-viewed/utils";

export interface RecentlyViewedRepository {
  getRecentlyViewed(): Promise<RecentlyViewedCollection>;
  addRecentlyViewed(
    product: RecentlyViewedTrackInput,
  ): Promise<RecentlyViewedCollection>;
  removeRecentlyViewed(productId: string): Promise<RecentlyViewedCollection>;
  clearRecentlyViewed(): Promise<RecentlyViewedCollection>;
}

function mapApiResponseToCollection(
  response: ReturnType<typeof recentlyViewedApiResponseSchema.parse>,
): RecentlyViewedCollection {
  return normalizeRecentlyViewedCollection({
    items: response.items.map((item) => ({
      productId: item.productId,
      slug: item.slug,
      title: item.title,
      thumbnail: item.thumbnail,
      price: item.price,
      currency: item.currency,
      viewedAt: item.viewedAt,
    })),
    total: response.total,
  });
}

export class HttpRecentlyViewedRepository implements RecentlyViewedRepository {
  constructor(
    private readonly api: HttpRecentlyViewedApi = new HttpRecentlyViewedApi(),
  ) {}

  async getRecentlyViewed(): Promise<RecentlyViewedCollection> {
    const response = await this.api.getRecentlyViewed();
    const validated = recentlyViewedApiResponseSchema.parse(response);

    return mapApiResponseToCollection(validated);
  }

  async addRecentlyViewed(
    product: RecentlyViewedTrackInput,
  ): Promise<RecentlyViewedCollection> {
    const payload = recentlyViewedTrackRequestSchema.parse(product);
    const response = await this.api.addRecentlyViewed(payload);
    const validated = recentlyViewedApiResponseSchema.parse(response);

    return mapApiResponseToCollection(validated);
  }

  async removeRecentlyViewed(
    productId: string,
  ): Promise<RecentlyViewedCollection> {
    const response = await this.api.removeRecentlyViewed(productId);
    const validated = recentlyViewedApiResponseSchema.parse(response);

    return mapApiResponseToCollection(validated);
  }

  async clearRecentlyViewed(): Promise<RecentlyViewedCollection> {
    const response = await this.api.clearRecentlyViewed();
    const validated = recentlyViewedApiResponseSchema.parse(response);

    return mapApiResponseToCollection(validated);
  }
}
