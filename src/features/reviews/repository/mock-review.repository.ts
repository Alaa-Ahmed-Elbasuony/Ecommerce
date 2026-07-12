import {
  REVIEW_MOCK_NETWORK_DELAY_MS,
  REVIEW_MOCK_STORAGE_KEY,
} from "@/features/reviews/constants";
import type { ReviewRepository } from "@/features/reviews/repository/review.repository";
import {
  getMockReviewsByProductId,
  MOCK_REVIEWS_SEED,
  MOCK_REVIEW_CURRENT_USER,
} from "@/features/reviews/repository/mock-reviews.data";
import type { ReviewApiResponse } from "@/features/reviews/schemas";
import type {
  CreateReviewRequest,
  RatingSummary,
  Review,
  ReviewListParams,
  ReviewListResult,
  UpdateReviewRequest,
} from "@/features/reviews/types";
import { mapReviewApiResponseToReview } from "@/features/reviews/api/review-api.types";
import {
  calculateAverageRating,
  calculateRatingDistribution,
} from "@/features/reviews/utils/rating-distribution";
import { ReviewBusinessError } from "@/features/reviews/utils/review-errors";
import { authTokenManager } from "@/shared/api/auth/token-manager";
import { calculateTotalPages } from "@/features/products/utils/pagination";
import { mockNetworkDelay } from "@/shared/utils/mock-delay";

function isBrowserEnvironment(): boolean {
  return typeof window !== "undefined";
}

function assertAuthenticated(): void {
  if (!authTokenManager.hasAccessToken()) {
    throw new ReviewBusinessError(
      "unauthorized",
      "Please sign in to manage reviews.",
    );
  }
}

function readStoredReviews(): ReviewApiResponse[] {
  if (!isBrowserEnvironment()) {
    return MOCK_REVIEWS_SEED.map((review) => ({ ...review }));
  }

  try {
    const raw = window.localStorage.getItem(REVIEW_MOCK_STORAGE_KEY);

    if (!raw) {
      return MOCK_REVIEWS_SEED.map((review) => ({ ...review }));
    }

    const parsed: unknown = JSON.parse(raw);

    if (!Array.isArray(parsed)) {
      return MOCK_REVIEWS_SEED.map((review) => ({ ...review }));
    }

    return parsed as ReviewApiResponse[];
  } catch {
    return MOCK_REVIEWS_SEED.map((review) => ({ ...review }));
  }
}

function writeStoredReviews(reviews: ReviewApiResponse[]): void {
  if (!isBrowserEnvironment()) {
    return;
  }

  window.localStorage.setItem(REVIEW_MOCK_STORAGE_KEY, JSON.stringify(reviews));
}

function toReview(apiReview: ReviewApiResponse): Review {
  return mapReviewApiResponseToReview(apiReview);
}

function toReviews(apiReviews: ReviewApiResponse[]): Review[] {
  return apiReviews.map(toReview);
}

function findReviewOrThrow(
  reviews: ReviewApiResponse[],
  id: string,
): ReviewApiResponse {
  const review = reviews.find((item) => item.id === id);

  if (!review) {
    throw new ReviewBusinessError("review_not_found", "Review not found.");
  }

  return review;
}

function getReviewsForProduct(
  reviews: ReviewApiResponse[],
  productId: string,
): ReviewApiResponse[] {
  const productPrefix = `review-${productId}-`;
  const productReviews = reviews.filter((review) =>
    review.id.startsWith(productPrefix),
  );

  if (productReviews.length > 0) {
    return productReviews;
  }

  return getMockReviewsByProductId(productId);
}

function buildRatingSummary(reviews: ReviewApiResponse[]): RatingSummary {
  const domainReviews = toReviews(reviews);

  return {
    averageRating: calculateAverageRating(domainReviews),
    totalReviews: domainReviews.length,
    distribution: calculateRatingDistribution(domainReviews),
  };
}

function paginateReviews(
  reviews: ReviewApiResponse[],
  page: number,
  limit: number,
): ReviewListResult {
  const sorted = [...reviews].sort(
    (left, right) =>
      new Date(right.createdAt).getTime() - new Date(left.createdAt).getTime(),
  );
  const totalItems = sorted.length;
  const totalPages = calculateTotalPages(totalItems, limit);
  const start = (page - 1) * limit;
  const items = sorted.slice(start, start + limit).map(toReview);

  return {
    items,
    page,
    limit,
    totalItems,
    totalPages,
  };
}

export class MockReviewRepository implements ReviewRepository {
  async getReviews(params: ReviewListParams): Promise<ReviewListResult> {
    await mockNetworkDelay(REVIEW_MOCK_NETWORK_DELAY_MS);

    const allReviews = readStoredReviews();
    const productReviews = getReviewsForProduct(allReviews, params.productId);

    return paginateReviews(productReviews, params.page, params.limit);
  }

  async createReview(input: CreateReviewRequest): Promise<Review> {
    await mockNetworkDelay(REVIEW_MOCK_NETWORK_DELAY_MS);
    assertAuthenticated();

    const current = readStoredReviews();
    const productReviews = getReviewsForProduct(current, input.productId);
    const existingUserReview = productReviews.find(
      (review) => review.userId === MOCK_REVIEW_CURRENT_USER.id,
    );

    if (existingUserReview) {
      throw new ReviewBusinessError(
        "validation_failed",
        "You have already reviewed this product. Edit your existing review instead.",
      );
    }

    const now = new Date().toISOString();
    const id = `review-${input.productId}-${crypto.randomUUID()}`;
    const created: ReviewApiResponse = {
      id,
      userId: MOCK_REVIEW_CURRENT_USER.id,
      userName: MOCK_REVIEW_CURRENT_USER.name,
      userAvatar: MOCK_REVIEW_CURRENT_USER.avatar,
      rating: input.rating,
      title: input.title,
      comment: input.comment,
      verifiedPurchase: false,
      createdAt: now,
      updatedAt: now,
    };

    const next = [...current, created];
    writeStoredReviews(next);
    return toReview(created);
  }

  async updateReview(input: UpdateReviewRequest): Promise<Review> {
    await mockNetworkDelay(REVIEW_MOCK_NETWORK_DELAY_MS);
    assertAuthenticated();

    const current = readStoredReviews();
    const existing = findReviewOrThrow(current, input.id);

    if (existing.userId !== MOCK_REVIEW_CURRENT_USER.id) {
      throw new ReviewBusinessError(
        "forbidden",
        "You can only edit your own reviews.",
      );
    }

    const updated: ReviewApiResponse = {
      ...existing,
      rating: input.rating,
      title: input.title,
      comment: input.comment,
      updatedAt: new Date().toISOString(),
    };

    const next = current.map((review) =>
      review.id === updated.id ? updated : review,
    );

    writeStoredReviews(next);
    return toReview(updated);
  }

  async deleteReview(id: string): Promise<void> {
    await mockNetworkDelay(REVIEW_MOCK_NETWORK_DELAY_MS);
    assertAuthenticated();

    const current = readStoredReviews();
    const existing = findReviewOrThrow(current, id);

    if (existing.userId !== MOCK_REVIEW_CURRENT_USER.id) {
      throw new ReviewBusinessError(
        "forbidden",
        "You can only delete your own reviews.",
      );
    }

    writeStoredReviews(current.filter((review) => review.id !== id));
  }

  async getRatingSummary(productId: string): Promise<RatingSummary> {
    await mockNetworkDelay(REVIEW_MOCK_NETWORK_DELAY_MS);

    const allReviews = readStoredReviews();
    const productReviews = getReviewsForProduct(allReviews, productId);

    return buildRatingSummary(productReviews);
  }
}

export function resetMockReviews(): Review[] {
  const seed = MOCK_REVIEWS_SEED.map((review) => ({ ...review }));
  writeStoredReviews(seed);
  return toReviews(seed);
}
