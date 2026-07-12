export const RECENTLY_VIEWED_ENDPOINTS = {
  list: "/recently-viewed",
  add: "/recently-viewed",
  remove: (productId: string) => `/recently-viewed/${productId}` as const,
  clear: "/recently-viewed",
} as const;
