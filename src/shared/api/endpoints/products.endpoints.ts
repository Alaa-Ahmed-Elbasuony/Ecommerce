export const PRODUCTS_ENDPOINTS = {
  list: "/products",
  filters: "/products/filters",
  detail: (slug: string) => `/products/${slug}` as const,
  related: (slug: string) => `/products/${slug}/related` as const,
  reviewsPreview: (slug: string) => `/products/${slug}/reviews-preview` as const,
} as const;
