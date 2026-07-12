export const CART_ENDPOINTS = {
  get: "/cart",
  addItem: "/cart/items",
  updateItem: (itemId: string) => `/cart/items/${itemId}` as const,
  removeItem: (itemId: string) => `/cart/items/${itemId}` as const,
  clear: "/cart",
} as const;
