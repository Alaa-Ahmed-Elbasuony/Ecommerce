import type {
  WishlistAddRequestApiDto,
  WishlistApiResponse,
} from "@/features/wishlist/api/wishlist-api.types";
import { apiRequest } from "@/shared/api/client/api-request";
import { WISHLIST_ENDPOINTS } from "@/shared/api/endpoints/wishlist.endpoints";

export class HttpWishlistApi {
  async getWishlist(signal?: AbortSignal): Promise<WishlistApiResponse> {
    return apiRequest<WishlistApiResponse>({
      method: "GET",
      url: WISHLIST_ENDPOINTS.list,
      config: { signal },
    });
  }

  async addToWishlist(
    payload: WishlistAddRequestApiDto,
    signal?: AbortSignal,
  ): Promise<void> {
    await apiRequest<void>({
      method: "POST",
      url: WISHLIST_ENDPOINTS.add,
      data: payload,
      config: { signal },
    });
  }

  async removeFromWishlist(
    productId: string,
    signal?: AbortSignal,
  ): Promise<void> {
    await apiRequest<void>({
      method: "DELETE",
      url: WISHLIST_ENDPOINTS.remove(productId),
      config: { signal },
    });
  }
}
