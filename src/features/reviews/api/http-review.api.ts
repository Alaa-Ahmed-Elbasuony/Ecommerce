import type {
  CreateReviewApiRequest,
  RatingSummaryApiResponse,
  ReviewApiResponse,
  ReviewListApiResponse,
  UpdateReviewApiRequest,
} from "@/features/reviews/schemas";
import { apiRequest } from "@/shared/api/client/api-request";
import { REVIEWS_ENDPOINTS } from "@/shared/api/endpoints/reviews.endpoints";

export class HttpReviewApi {
  async getReviews(
    productId: string,
    params: { page: number; limit: number },
    signal?: AbortSignal,
  ): Promise<ReviewListApiResponse> {
    return apiRequest<ReviewListApiResponse>({
      method: "GET",
      url: REVIEWS_ENDPOINTS.productReviews(productId),
      params: {
        page: params.page,
        limit: params.limit,
      },
      config: { signal },
    });
  }

  async createReview(
    productId: string,
    payload: CreateReviewApiRequest,
    signal?: AbortSignal,
  ): Promise<ReviewApiResponse> {
    return apiRequest<ReviewApiResponse, CreateReviewApiRequest>({
      method: "POST",
      url: REVIEWS_ENDPOINTS.productReviews(productId),
      data: payload,
      config: { signal },
    });
  }

  async updateReview(
    reviewId: string,
    payload: UpdateReviewApiRequest,
    signal?: AbortSignal,
  ): Promise<ReviewApiResponse> {
    return apiRequest<ReviewApiResponse, UpdateReviewApiRequest>({
      method: "PATCH",
      url: REVIEWS_ENDPOINTS.reviewById(reviewId),
      data: payload,
      config: { signal },
    });
  }

  async deleteReview(reviewId: string, signal?: AbortSignal): Promise<void> {
    await apiRequest<void>({
      method: "DELETE",
      url: REVIEWS_ENDPOINTS.reviewById(reviewId),
      config: { signal },
    });
  }

  async getRatingSummary(
    productId: string,
    signal?: AbortSignal,
  ): Promise<RatingSummaryApiResponse> {
    return apiRequest<RatingSummaryApiResponse>({
      method: "GET",
      url: REVIEWS_ENDPOINTS.productRatingSummary(productId),
      config: { signal },
    });
  }
}
