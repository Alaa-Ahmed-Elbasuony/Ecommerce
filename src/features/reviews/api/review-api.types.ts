import type {
  RatingSummaryApiResponse,
  ReviewApiResponse,
  ReviewListApiResponse,
} from "@/features/reviews/schemas";
import type {
  RatingSummary,
  Review,
  ReviewListResult,
} from "@/features/reviews/types";

export type {
  RatingSummaryApiResponse,
  ReviewApiResponse,
  ReviewListApiResponse,
} from "@/features/reviews/schemas";

export function mapReviewApiResponseToReview(dto: ReviewApiResponse): Review {
  return {
    id: dto.id,
    userId: dto.userId,
    userName: dto.userName,
    userAvatar: dto.userAvatar,
    rating: dto.rating,
    title: dto.title,
    comment: dto.comment,
    verifiedPurchase: dto.verifiedPurchase,
    createdAt: dto.createdAt,
    updatedAt: dto.updatedAt,
  };
}

export function mapReviewListApiResponseToResult(
  response: ReviewListApiResponse,
): ReviewListResult {
  return {
    items: response.items.map(mapReviewApiResponseToReview),
    page: response.page,
    limit: response.limit,
    totalItems: response.totalItems,
    totalPages: response.totalPages,
  };
}

export function mapRatingSummaryApiResponseToSummary(
  response: RatingSummaryApiResponse,
): RatingSummary {
  return {
    averageRating: response.averageRating,
    totalReviews: response.totalReviews,
    distribution: response.distribution,
  };
}
