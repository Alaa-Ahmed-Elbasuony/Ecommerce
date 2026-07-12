import type { ProductListParams, ProductListResult } from "@/features/products/types/product.types";

export type ProductSortOption =
  | "newest"
  | "price-asc"
  | "price-desc"
  | "rating-desc"
  | "popular";

export type ProductAvailabilityFilter =
  | "in-stock"
  | "out-of-stock"
  | "low-stock"
  | "preorder";

export type ProductFilterParams = {
  category?: string;
  brand?: string;
  minPrice?: number;
  maxPrice?: number;
  rating?: number;
  availability?: ProductAvailabilityFilter;
  sort?: ProductSortOption;
};

export type ProductSearchParams = ProductListParams &
  ProductFilterParams & {
    q?: string;
  };

export type ProductSearchResult = ProductListResult;

export type FilterOption = {
  value: string;
  label: string;
  count: number;
};

export type PriceRangeFilter = {
  min: number;
  max: number;
};

export type AvailableProductFilters = {
  categories: FilterOption[];
  brands: FilterOption[];
  priceRange: PriceRangeFilter;
  ratings: FilterOption[];
  availabilities: FilterOption[];
};
