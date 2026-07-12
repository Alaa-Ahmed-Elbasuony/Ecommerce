import { STOCK_STATUS_LABELS } from "@/features/products/constants";
import type { Product, StockStatus } from "@/features/products/types";

export function getStockStatusLabel(status: StockStatus): string {
  return STOCK_STATUS_LABELS[status];
}

export function isProductOnSale(product: Product): boolean {
  return (
    product.compareAtPrice !== null &&
    product.compareAtPrice > product.price
  );
}

export function isProductOutOfStock(product: Product): boolean {
  return product.stockStatus === "out_of_stock";
}

export function getProductImageAlt(product: Product, index = 0): string {
  const image = product.images[index];
  if (image?.alt) {
    return image.alt;
  }

  return `${product.title} product image`;
}
