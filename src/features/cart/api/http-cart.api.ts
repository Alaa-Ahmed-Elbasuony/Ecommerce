import type {
  CartAddItemRequestApiDto,
  CartApiResponse,
  CartUpdateItemRequestApiDto,
} from "@/features/cart/api/cart-api.types";
import { apiRequest } from "@/shared/api/client/api-request";
import { CART_ENDPOINTS } from "@/shared/api/endpoints/cart.endpoints";

export class HttpCartApi {
  async getCart(signal?: AbortSignal): Promise<CartApiResponse> {
    return apiRequest<CartApiResponse>({
      method: "GET",
      url: CART_ENDPOINTS.get,
      config: { signal },
    });
  }

  async addItem(
    payload: CartAddItemRequestApiDto,
    signal?: AbortSignal,
  ): Promise<CartApiResponse> {
    return apiRequest<CartApiResponse>({
      method: "POST",
      url: CART_ENDPOINTS.addItem,
      data: payload,
      config: { signal },
    });
  }

  async updateItem(
    itemId: string,
    payload: CartUpdateItemRequestApiDto,
    signal?: AbortSignal,
  ): Promise<CartApiResponse> {
    return apiRequest<CartApiResponse>({
      method: "PATCH",
      url: CART_ENDPOINTS.updateItem(itemId),
      data: payload,
      config: { signal },
    });
  }

  async removeItem(
    itemId: string,
    signal?: AbortSignal,
  ): Promise<CartApiResponse> {
    return apiRequest<CartApiResponse>({
      method: "DELETE",
      url: CART_ENDPOINTS.removeItem(itemId),
      config: { signal },
    });
  }

  async clearCart(signal?: AbortSignal): Promise<CartApiResponse> {
    return apiRequest<CartApiResponse>({
      method: "DELETE",
      url: CART_ENDPOINTS.clear,
      config: { signal },
    });
  }
}
