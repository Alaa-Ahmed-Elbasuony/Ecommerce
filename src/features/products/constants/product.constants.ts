export const PRODUCT_ROUTES = {
  list: "/products",
  detail: (slug: string) => `/products/${slug}` as const,
} as const;

export const PRODUCT_QUERY_KEYS = {
  all: ["products"] as const,
  lists: () => [...PRODUCT_QUERY_KEYS.all, "list"] as const,
  list: (params: Record<string, unknown>) =>
    [...PRODUCT_QUERY_KEYS.lists(), params] as const,
  detail: (slug: string) =>
    [...PRODUCT_QUERY_KEYS.all, "detail", slug] as const,
  related: (slug: string) =>
    [...PRODUCT_QUERY_KEYS.all, "related", slug] as const,
  reviewsPreview: (slug: string) =>
    [...PRODUCT_QUERY_KEYS.all, "reviews-preview", slug] as const,
} as const;

export const PRODUCT_RELATED_LIMIT = 4;
export const PRODUCT_REVIEWS_PREVIEW_LIMIT = 3;

export const PRODUCT_DEFAULT_PAGE = 1;
export const PRODUCT_DEFAULT_LIMIT = 20;
export const PRODUCT_MAX_LIMIT = 100;

export const PRODUCT_PAGE_SIZE_OPTIONS = [12, 20, 40, 60] as const;

export const PRODUCT_QUERY_STALE_TIME_MS = 60_000;
export const PRODUCT_QUERY_RETRY_COUNT = 2;

export const PRODUCT_GRID_COLUMNS = {
  mobile: 1,
  tablet: 2,
  desktop: 3,
} as const;

export const STOCK_STATUS_LABELS = {
  in_stock: "In stock",
  low_stock: "Low stock",
  out_of_stock: "Out of stock",
  preorder: "Pre-order",
} as const;
