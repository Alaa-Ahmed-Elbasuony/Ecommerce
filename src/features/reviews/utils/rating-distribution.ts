import type { RatingDistributionCounts, Review } from "@/features/reviews/types";

export function createEmptyRatingDistribution(): RatingDistributionCounts {
  return {
    1: 0,
    2: 0,
    3: 0,
    4: 0,
    5: 0,
  };
}

export function calculateRatingDistribution(
  reviews: Review[],
): RatingDistributionCounts {
  const distribution = createEmptyRatingDistribution();

  for (const review of reviews) {
    const rating = Math.min(5, Math.max(1, Math.round(review.rating))) as
      | 1
      | 2
      | 3
      | 4
      | 5;
    distribution[rating] += 1;
  }

  return distribution;
}

export function calculateAverageRating(reviews: Review[]): number {
  if (reviews.length === 0) {
    return 0;
  }

  const total = reviews.reduce((sum, review) => sum + review.rating, 0);
  return Math.round((total / reviews.length) * 10) / 10;
}

export function getDistributionPercentage(
  count: number,
  total: number,
): number {
  if (total === 0) {
    return 0;
  }

  return Math.round((count / total) * 100);
}
