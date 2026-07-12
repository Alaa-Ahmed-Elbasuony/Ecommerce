import { ORDERS_MOCK_NETWORK_DELAY_MS, ORDERS_MOCK_STORAGE_KEY } from "@/features/orders/constants";
import type { OrdersRepository } from "@/features/orders/repository/orders.repository";
import {
  findMockOrderById,
  MOCK_ORDERS,
} from "@/features/orders/repository/mock-orders.data";
import type { Order, OrderListParams, OrderListResult } from "@/features/orders/types";
import {
  calculateOrderListTotalPages,
  mapOrderToListItem,
} from "@/features/orders/utils/order-display";
import { mockNetworkDelay } from "@/shared/utils/mock-delay";

function isBrowserEnvironment(): boolean {
  return typeof window !== "undefined";
}

function readStoredOrders(): Order[] {
  if (!isBrowserEnvironment()) {
    return MOCK_ORDERS;
  }

  try {
    const raw = window.localStorage.getItem(ORDERS_MOCK_STORAGE_KEY);

    if (!raw) {
      return MOCK_ORDERS;
    }

    const parsed: unknown = JSON.parse(raw);

    if (!Array.isArray(parsed)) {
      return MOCK_ORDERS;
    }

    const storedOrders = parsed.filter(
      (entry): entry is Order =>
        Boolean(entry) &&
        typeof entry === "object" &&
        "id" in entry &&
        typeof entry.id === "string" &&
        "orderNumber" in entry &&
        typeof entry.orderNumber === "string",
    );

    if (storedOrders.length === 0) {
      return MOCK_ORDERS;
    }

    const storedIds = new Set(storedOrders.map((order) => order.id));
    const seedOrders = MOCK_ORDERS.filter((order) => !storedIds.has(order.id));

    return [...storedOrders, ...seedOrders].sort(
      (left, right) =>
        new Date(right.createdAt).getTime() - new Date(left.createdAt).getTime(),
    );
  } catch {
    return MOCK_ORDERS;
  }
}

function writeStoredOrders(orders: Order[]): void {
  if (!isBrowserEnvironment()) {
    return;
  }

  const userPlacedOrders = orders.filter(
    (order) => !MOCK_ORDERS.some((seed) => seed.id === order.id),
  );

  window.localStorage.setItem(
    ORDERS_MOCK_STORAGE_KEY,
    JSON.stringify(userPlacedOrders),
  );
}

export function appendMockOrder(order: Order): void {
  const orders = readStoredOrders();
  const nextOrders = [order, ...orders.filter((entry) => entry.id !== order.id)];
  writeStoredOrders(nextOrders);
}

export class MockOrdersRepository implements OrdersRepository {
  async getOrders(params: OrderListParams): Promise<OrderListResult> {
    await mockNetworkDelay(ORDERS_MOCK_NETWORK_DELAY_MS);

    const orders = readStoredOrders();
    const totalItems = orders.length;
    const totalPages = calculateOrderListTotalPages(totalItems, params.limit);
    const start = (params.page - 1) * params.limit;
    const pageItems = orders
      .slice(start, start + params.limit)
      .map(mapOrderToListItem);

    return {
      items: pageItems,
      page: params.page,
      limit: params.limit,
      totalItems,
      totalPages,
    };
  }

  async getOrderById(id: string): Promise<Order | null> {
    await mockNetworkDelay(ORDERS_MOCK_NETWORK_DELAY_MS);

    const orders = readStoredOrders();
    return orders.find((order) => order.id === id || order.orderNumber === id) ?? null;
  }
}

export function findMockOrder(id: string): Order | null {
  return findMockOrderById(id) ?? null;
}
