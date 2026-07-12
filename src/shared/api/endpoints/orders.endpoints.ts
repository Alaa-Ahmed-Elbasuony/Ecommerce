export const ORDERS_ENDPOINTS = {
  list: "/orders",
  detail: (id: string) => `/orders/${id}` as const,
} as const;
