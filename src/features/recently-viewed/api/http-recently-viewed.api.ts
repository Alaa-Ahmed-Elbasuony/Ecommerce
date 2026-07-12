import type {
  RecentlyViewedApiResponse,
  RecentlyViewedTrackRequestApiDto,
} from "@/features/recently-viewed/api/recently-viewed-api.types";
import { apiRequest } from "@/shared/api/client/api-request";
import { RECENTLY_VIEWED_ENDPOINTS } from "@/shared/api/endpoints/recently-viewed.endpoints";

export class HttpRecentlyViewedApi {
  async getRecentlyViewed(signal?: AbortSignal): Promise<RecentlyViewedApiResponse> {
    return apiRequest<RecentlyViewedApiResponse>({
      method: "GET",
      url: RECENTLY_VIEWED_ENDPOINTS.list,
      config: { signal },
    });
  }

  async addRecentlyViewed(
    payload: RecentlyViewedTrackRequestApiDto,
    signal?: AbortSignal,
  ): Promise<RecentlyViewedApiResponse> {
    return apiRequest<RecentlyViewedApiResponse>({
      method: "POST",
      url: RECENTLY_VIEWED_ENDPOINTS.add,
      data: payload,
      config: { signal },
    });
  }

  async removeRecentlyViewed(
    productId: string,
    signal?: AbortSignal,
  ): Promise<RecentlyViewedApiResponse> {
    return apiRequest<RecentlyViewedApiResponse>({
      method: "DELETE",
      url: RECENTLY_VIEWED_ENDPOINTS.remove(productId),
      config: { signal },
    });
  }

  async clearRecentlyViewed(signal?: AbortSignal): Promise<RecentlyViewedApiResponse> {
    return apiRequest<RecentlyViewedApiResponse>({
      method: "DELETE",
      url: RECENTLY_VIEWED_ENDPOINTS.clear,
      config: { signal },
    });
  }
}
