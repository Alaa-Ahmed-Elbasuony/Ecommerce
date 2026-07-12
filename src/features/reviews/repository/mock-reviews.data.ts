import { MOCK_PRODUCTS } from "@/features/products/repository/mock-products.data";
import {
  MOCK_PROFILE_DISPLAY_NAME,
  MOCK_PROFILE_SEED,
} from "@/features/profile/repository/mock-profile.data";
import type { ReviewApiResponse } from "@/features/reviews/schemas";

const REVIEW_TITLES = [
  "Exceeded expectations",
  "Great value for money",
  "Solid everyday choice",
  "Would recommend",
  "Impressive quality",
  "Exactly what I needed",
  "Good but not perfect",
  "Fast delivery",
] as const;

const REVIEW_COMMENTS = [
  "The build quality feels premium and it arrived exactly as described. I have been using it daily and it holds up well.",
  "Easy to use right out of the box with thoughtful details throughout. Setup took only a few minutes.",
  "A dependable option that balances performance and price well. Would buy again for a gift.",
  "Looks great and performs consistently in daily use. Customer support was helpful when I had a question.",
  "Happy with the purchase overall. Packaging was secure and the product matched the listing photos.",
  "Strong performance for the price point. A few minor quirks, but nothing that affects daily use.",
  "Shipping was quick and the item was well protected. The materials feel durable and well finished.",
  "This has become a regular part of my routine. Simple, reliable, and worth the investment.",
] as const;

const REVIEWER_NAMES = [
  "Alex Morgan",
  "Jamie Lee",
  "Taylor Brooks",
  "Jordan Kim",
  "Casey Rivera",
  "Morgan Patel",
  "Riley Chen",
  "Sam Wilson",
] as const;

function createReviewForProduct(
  productId: string,
  index: number,
  productAverageRating: number,
): ReviewApiResponse {
  const rating = Math.min(
    5,
    Math.max(1, Math.round(productAverageRating - 1 + (index % 3))),
  );
  const reviewerIndex = index % REVIEWER_NAMES.length;

  return {
    id: `review-${productId}-${index + 1}`,
    userId: `user-${reviewerIndex + 1}`,
    userName: REVIEWER_NAMES[reviewerIndex] ?? REVIEWER_NAMES[0],
    userAvatar: null,
    rating,
    title: REVIEW_TITLES[index % REVIEW_TITLES.length] ?? REVIEW_TITLES[0],
    comment:
      REVIEW_COMMENTS[index % REVIEW_COMMENTS.length] ?? REVIEW_COMMENTS[0],
    verifiedPurchase: index % 2 === 0,
    createdAt: new Date(
      Date.UTC(2025, index % 12, (index % 20) + 1),
    ).toISOString(),
    updatedAt: new Date(
      Date.UTC(2025, index % 12, (index % 20) + 1),
    ).toISOString(),
  };
}

export const MOCK_REVIEWS_SEED: ReviewApiResponse[] = MOCK_PRODUCTS.flatMap(
  (product) => {
    const reviewCount = Math.min(product.reviewCount, 8);

    return Array.from({ length: reviewCount }, (_, index) =>
      createReviewForProduct(product.id, index, product.averageRating),
    );
  },
);

export const MOCK_REVIEW_CURRENT_USER = {
  id: MOCK_PROFILE_SEED.id,
  name: MOCK_PROFILE_DISPLAY_NAME,
  avatar: MOCK_PROFILE_SEED.avatar,
} as const;

export function getMockReviewsByProductId(
  productId: string,
): ReviewApiResponse[] {
  return MOCK_REVIEWS_SEED.filter((review) =>
    review.id.startsWith(`review-${productId}-`),
  );
}
