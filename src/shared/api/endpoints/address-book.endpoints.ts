export const ADDRESS_BOOK_ENDPOINTS = {
  addresses: "/addresses",
  addressById: (id: string) => `/addresses/${id}`,
  addressDefault: (id: string) => `/addresses/${id}/default`,
} as const;
