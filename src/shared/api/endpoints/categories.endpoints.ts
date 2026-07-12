export const CATEGORIES_ENDPOINTS = {
  list: "/categories",
  detail: (slug: string) => `/categories/${slug}` as const,
} as const;
