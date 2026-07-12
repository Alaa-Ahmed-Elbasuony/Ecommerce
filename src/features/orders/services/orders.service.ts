import { ordersRepository } from "@/features/orders/repository";
import { orderIdSchema, orderListParamsSchema } from "@/features/orders/schemas";
import type {
  Order,
  OrderListParams,
  OrderListResult,
} from "@/features/orders/types";
import { OrderNotFoundError } from "@/features/orders/utils/order-errors";

export class OrdersService {
  constructor(private readonly repository = ordersRepository) {}

  async getOrders(params: OrderListParams): Promise<OrderListResult> {
    const validated = orderListParamsSchema.parse(params);
    return this.repository.getOrders(validated);
  }

  async getOrderById(id: string): Promise<Order> {
    const validatedId = orderIdSchema.parse(id);
    const order = await this.repository.getOrderById(validatedId);

    if (!order) {
      throw new OrderNotFoundError(validatedId);
    }

    return order;
  }

  async tryGetOrderById(id: string): Promise<Order | null> {
    const validatedId = orderIdSchema.parse(id);
    return this.repository.getOrderById(validatedId);
  }
}

export const ordersService = new OrdersService();
