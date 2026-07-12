import { MockOrdersRepository } from "@/features/orders/repository/mock-orders.repository";
import {
  HttpOrdersRepository,
  type OrdersRepository,
} from "@/features/orders/repository/orders.repository";

export type OrdersDataSource = "mock" | "http";

function resolveOrdersDataSource(): OrdersDataSource {
  const source = process.env.NEXT_PUBLIC_ORDERS_DATA_SOURCE;

  if (source === "http") {
    return "http";
  }

  return "mock";
}

export function createOrdersRepository(): OrdersRepository {
  const dataSource = resolveOrdersDataSource();

  if (dataSource === "http") {
    return new HttpOrdersRepository();
  }

  return new MockOrdersRepository();
}

export const ordersRepository = createOrdersRepository();
