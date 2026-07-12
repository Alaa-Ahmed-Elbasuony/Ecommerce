import { MockProductRepository } from "@/features/products/repository/mock-product.repository";
import {
  HttpProductRepository,
  type ProductRepository,
} from "@/features/products/repository/product.repository";

export type ProductDataSource = "mock" | "http";

function resolveProductDataSource(): ProductDataSource {
  const source = process.env.NEXT_PUBLIC_PRODUCT_DATA_SOURCE;

  if (source === "http") {
    return "http";
  }

  return "mock";
}

export function createProductRepository(): ProductRepository {
  const dataSource = resolveProductDataSource();

  if (dataSource === "http") {
    return new HttpProductRepository();
  }

  return new MockProductRepository();
}

export const productRepository = createProductRepository();
