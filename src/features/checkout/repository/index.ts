import { MockCheckoutRepository } from "@/features/checkout/repository/mock-checkout.repository";
import {
  HttpCheckoutRepository,
  type CheckoutRepository,
} from "@/features/checkout/repository/checkout.repository";

export type CheckoutDataSource = "mock" | "http";

function resolveCheckoutDataSource(): CheckoutDataSource {
  const source = process.env.NEXT_PUBLIC_CHECKOUT_DATA_SOURCE;

  if (source === "http") {
    return "http";
  }

  return "mock";
}

export function createCheckoutRepository(): CheckoutRepository {
  const dataSource = resolveCheckoutDataSource();

  if (dataSource === "http") {
    return new HttpCheckoutRepository();
  }

  return new MockCheckoutRepository();
}

export const checkoutRepository = createCheckoutRepository();
