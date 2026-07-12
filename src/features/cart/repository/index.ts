import { MockCartRepository } from "@/features/cart/repository/mock-cart.repository";
import {
  HttpCartRepository,
  type CartRepository,
} from "@/features/cart/repository/cart.repository";

export type CartDataSource = "mock" | "http";

function resolveCartDataSource(): CartDataSource {
  const source = process.env.NEXT_PUBLIC_CART_DATA_SOURCE;

  if (source === "http") {
    return "http";
  }

  return "mock";
}

export function createCartRepository(): CartRepository {
  const dataSource = resolveCartDataSource();

  if (dataSource === "http") {
    return new HttpCartRepository();
  }

  return new MockCartRepository();
}

export const cartRepository = createCartRepository();
