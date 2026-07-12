import type {
  OrderApiResponse,
  OrderListApiParams,
  OrderListApiResponse,
} from "@/features/orders/api/orders-api.types";
import { apiRequest } from "@/shared/api/client/api-request";
import { ORDERS_ENDPOINTS } from "@/shared/api/endpoints/orders.endpoints";

export class HttpOrdersApi {
  async getOrders(
    params: OrderListApiParams,
    signal?: AbortSignal,
  ): Promise<OrderListApiResponse> {
    return apiRequest<OrderListApiResponse>({
      method: "GET",
      url: ORDERS_ENDPOINTS.list,
      params: {
        page: params.page,
        limit: params.limit,
      },
      config: { signal },
    });
  }

  async getOrderById(
    id: string,
    signal?: AbortSignal,
  ): Promise<OrderApiResponse> {
    return apiRequest<OrderApiResponse>({
      method: "GET",
      url: ORDERS_ENDPOINTS.detail(id),
      config: { signal },
    });
  }
}
