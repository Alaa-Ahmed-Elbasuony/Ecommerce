import type { QueryClient } from "@tanstack/react-query";

import { REVIEWS_QUERY_KEYS } from "@/features/reviews/constants";
import type {
  CreateReviewRequest,
  RatingSummary,
  Review,
  ReviewListResult,
} from "@/features/reviews/types";
import {
  calculateAverageRating,
  createEmptyRatingDistribution,
} from "@/features/reviews/utils/rating-distribution";

export function getReviewsSnapshot(
  queryClient: QueryClient,
  productId: string,
  page: number,
  limit: number,
): ReviewListResult | undefined {
  return queryClient.getQueryData<ReviewListResult>(
    REVIEWS_QUERY_KEYS.list(productId, page, limit),
  );
}

export function setReviewsSnapshot(
  queryClient: QueryClient,
  productId: string,
  page: number,
  limit: number,
  result: ReviewListResult | undefined,
): void {
  queryClient.setQueryData(
    REVIEWS_QUERY_KEYS.list(productId, page, limit),
    result,
  );
}

export function getRatingSummarySnapshot(
  queryClient: QueryClient,
  productId: string,
): RatingSummary | undefined {
  return queryClient.getQueryData<RatingSummary>(
    REVIEWS_QUERY_KEYS.summary(productId),
  );
}

export function setRatingSummarySnapshot(
  queryClient: QueryClient,
  productId: string,
  summary: RatingSummary | undefined,
): void {
  queryClient.setQueryData(REVIEWS_QUERY_KEYS.summary(productId), summary);
}

export async function cancelReviewQueries(
  queryClient: QueryClient,
): Promise<void> {
  await queryClient.cancelQueries({ queryKey: REVIEWS_QUERY_KEYS.all });
}

export function createOptimisticReview(
  input: CreateReviewRequest,
  id: string,
  user: { id: string; name: string; avatar: string | null },
): Review {
  const now = new Date().toISOString();

  return {
    id,
    userId: user.id,
    userName: user.name,
    userAvatar: user.avatar,
    rating: input.rating,
    title: input.title,
    comment: input.comment,
    verifiedPurchase: false,
    createdAt: now,
    updatedAt: now,
  };
}

export function createReviewListWithAdded(
  current: ReviewListResult | undefined,
  review: Review,
): ReviewListResult | undefined {
  if (!current) {
    return current;
  }

  return {
    ...current,
    items: [review, ...current.items].slice(0, current.limit),
    totalItems: current.totalItems + 1,
    totalPages: Math.max(
      1,
      Math.ceil((current.totalItems + 1) / current.limit),
    ),
  };
}

export function createReviewListWithUpdated(
  current: ReviewListResult | undefined,
  review: Review,
): ReviewListResult | undefined {
  if (!current) {
    return current;
  }

  return {
    ...current,
    items: current.items.map((item) => (item.id === review.id ? review : item)),
  };
}

export function createReviewListWithRemoved(
  current: ReviewListResult | undefined,
  reviewId: string,
): ReviewListResult | undefined {
  if (!current) {
    return current;
  }

  const nextTotalItems = Math.max(0, current.totalItems - 1);

  return {
    ...current,
    items: current.items.filter((item) => item.id !== reviewId),
    totalItems: nextTotalItems,
    totalPages:
      nextTotalItems === 0
        ? 0
        : Math.max(1, Math.ceil(nextTotalItems / current.limit)),
  };
}

export function mergeReviewUpdate(
  current: Review | undefined,
  updates: Pick<Review, "rating" | "title" | "comment">,
): Review | undefined {
  if (!current) {
    return current;
  }

  return {
    ...current,
    ...updates,
    updatedAt: new Date().toISOString(),
  };
}

export function applyReviewToSummary(
  current: RatingSummary | undefined,
  review: Review,
  mode: "create" | "update" | "delete",
  previousRating?: number,
): RatingSummary {
  const base = current ?? {
    averageRating: 0,
    totalReviews: 0,
    distribution: createEmptyRatingDistribution(),
  };

  const distribution = { ...base.distribution };

  if (mode === "create") {
    const rating = Math.min(5, Math.max(1, Math.round(review.rating))) as
      | 1
      | 2
      | 3
      | 4
      | 5;
    distribution[rating] += 1;

    const totalReviews = base.totalReviews + 1;
    const totalRating =
      base.averageRating * base.totalReviews + review.rating;

    return {
      averageRating:
        totalReviews === 0
          ? 0
          : Math.round((totalRating / totalReviews) * 10) / 10,
      totalReviews,
      distribution,
    };
  }

  if (mode === "delete") {
    const rating = Math.min(5, Math.max(1, Math.round(review.rating))) as
      | 1
      | 2
      | 3
      | 4
      | 5;
    distribution[rating] = Math.max(0, distribution[rating] - 1);

    const totalReviews = Math.max(0, base.totalReviews - 1);
    const totalRating =
      base.averageRating * base.totalReviews - review.rating;

    return {
      averageRating:
        totalReviews === 0
          ? 0
          : Math.round((totalRating / totalReviews) * 10) / 10,
      totalReviews,
      distribution,
    };
  }

  if (previousRating !== undefined) {
    const oldRating = Math.min(5, Math.max(1, Math.round(previousRating))) as
      | 1
      | 2
      | 3
      | 4
      | 5;
    const newRating = Math.min(5, Math.max(1, Math.round(review.rating))) as
      | 1
      | 2
      | 3
      | 4
      | 5;

    if (oldRating !== newRating) {
      distribution[oldRating] = Math.max(0, distribution[oldRating] - 1);
      distribution[newRating] += 1;
    }
  }

  const reviewsForAverage = Object.entries(distribution).flatMap(
    ([rating, count]) =>
      Array.from({ length: count }, () => Number(rating)),
  );

  return {
    averageRating: calculateAverageRating(
      reviewsForAverage.map((rating, index) => ({
        id: `temp-${index}`,
        userId: "",
        userName: "",
        userAvatar: null,
        rating,
        title: "",
        comment: "",
        verifiedPurchase: false,
        createdAt: "",
        updatedAt: "",
      })),
    ),
    totalReviews: base.totalReviews,
    distribution,
  };
}
