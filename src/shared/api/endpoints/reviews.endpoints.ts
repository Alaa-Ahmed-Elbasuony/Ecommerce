export const REVIEWS_ENDPOINTS = {
  productReviews: (productId: string) =>
    `/products/${productId}/reviews` as const,
  productRatingSummary: (productId: string) =>
    `/products/${productId}/rating-summary` as const,
  reviewById: (reviewId: string) => `/reviews/${reviewId}` as const,
} as const;
