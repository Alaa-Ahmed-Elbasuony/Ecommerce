import { HttpOrdersApi } from "@/features/orders/api/http-orders.api";
import {
  mapOrderApiResponseToOrder,
  mapOrderListApiResponseToResult,
} from "@/features/orders/api/orders-api.types";
import {
  orderApiSchema,
  orderListApiResponseSchema,
} from "@/features/orders/schemas";
import type {
  Order,
  OrderListParams,
  OrderListResult,
} from "@/features/orders/types";

export interface OrdersRepository {
  getOrders(params: OrderListParams): Promise<OrderListResult>;
  getOrderById(id: string): Promise<Order | null>;
}

export class HttpOrdersRepository implements OrdersRepository {
  constructor(private readonly api: HttpOrdersApi = new HttpOrdersApi()) {}

  async getOrders(params: OrderListParams): Promise<OrderListResult> {
    const response = await this.api.getOrders(params);
    const validated = orderListApiResponseSchema.parse(response);
    return mapOrderListApiResponseToResult(validated);
  }

  async getOrderById(id: string): Promise<Order | null> {
    const response = await this.api.getOrderById(id);
    const validated = orderApiSchema.parse(response);
    return mapOrderApiResponseToOrder(validated);
  }
}
