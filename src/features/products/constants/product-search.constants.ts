import type {
  ProductAvailabilityFilter,
  ProductSortOption,
} from "@/features/products/types/product-search.types";

export const PRODUCT_SORT_OPTIONS = [
  "newest",
  "price-asc",
  "price-desc",
  "rating-desc",
  "popular",
] as const satisfies readonly ProductSortOption[];

export const PRODUCT_AVAILABILITY_FILTER_VALUES = [
  "in-stock",
  "out-of-stock",
  "low-stock",
  "preorder",
] as const satisfies readonly ProductAvailabilityFilter[];

export const PRODUCT_SORT_LABELS: Record<ProductSortOption, string> = {
  newest: "Newest",
  "price-asc": "Price: Low to High",
  "price-desc": "Price: High to Low",
  "rating-desc": "Highest Rated",
  popular: "Most Popular",
};

export const PRODUCT_AVAILABILITY_FILTER_LABELS: Record<
  ProductAvailabilityFilter,
  string
> = {
  "in-stock": "In stock",
  "out-of-stock": "Out of stock",
  "low-stock": "Low stock",
  preorder: "Pre-order",
};

export const PRODUCT_SEARCH_DEBOUNCE_MS = 400;

export const PRODUCT_SEARCH_QUERY_KEYS = {
  all: ["product-search"] as const,
  searches: () => [...PRODUCT_SEARCH_QUERY_KEYS.all, "search"] as const,
  search: (params: Record<string, unknown>) =>
    [...PRODUCT_SEARCH_QUERY_KEYS.searches(), params] as const,
  filters: () => [...PRODUCT_SEARCH_QUERY_KEYS.all, "filters"] as const,
} as const;

export const PRODUCT_SEARCH_URL_PARAMS = {
  q: "q",
  page: "page",
  limit: "limit",
  sort: "sort",
  category: "category",
  brand: "brand",
  minPrice: "minPrice",
  maxPrice: "maxPrice",
  rating: "rating",
  availability: "availability",
} as const;
