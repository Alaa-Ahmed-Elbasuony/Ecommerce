import type { ProductAvailabilityFilter } from "@/features/products/types/product-search.types";
import type { StockStatus } from "@/features/products/types/product.types";

const STOCK_STATUS_TO_AVAILABILITY: Record<
  StockStatus,
  ProductAvailabilityFilter
> = {
  in_stock: "in-stock",
  low_stock: "low-stock",
  out_of_stock: "out-of-stock",
  preorder: "preorder",
};

const AVAILABILITY_TO_STOCK_STATUS: Record<
  ProductAvailabilityFilter,
  StockStatus
> = {
  "in-stock": "in_stock",
  "low-stock": "low_stock",
  "out-of-stock": "out_of_stock",
  preorder: "preorder",
};

export function mapStockStatusToAvailabilityFilter(
  stockStatus: StockStatus,
): ProductAvailabilityFilter {
  return STOCK_STATUS_TO_AVAILABILITY[stockStatus];
}

export function mapAvailabilityFilterToStockStatus(
  availability: ProductAvailabilityFilter,
): StockStatus {
  return AVAILABILITY_TO_STOCK_STATUS[availability];
}
