export const WISHLIST_ENDPOINTS = {
  list: "/wishlist",
  add: "/wishlist",
  remove: (productId: string) => `/wishlist/${productId}` as const,
} as const;
