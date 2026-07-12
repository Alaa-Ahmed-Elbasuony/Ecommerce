import { HttpReviewApi } from "@/features/reviews/api/http-review.api";
import {
  createReviewApiRequestSchema,
  ratingSummaryApiResponseSchema,
  reviewApiResponseSchema,
  reviewListApiResponseSchema,
  updateReviewApiRequestSchema,
} from "@/features/reviews/schemas";
import type {
  CreateReviewRequest,
  RatingSummary,
  Review,
  ReviewListParams,
  ReviewListResult,
  UpdateReviewRequest,
} from "@/features/reviews/types";
import {
  mapRatingSummaryApiResponseToSummary,
  mapReviewApiResponseToReview,
  mapReviewListApiResponseToResult,
} from "@/features/reviews/api/review-api.types";

export interface ReviewRepository {
  getReviews(params: ReviewListParams): Promise<ReviewListResult>;
  createReview(input: CreateReviewRequest): Promise<Review>;
  updateReview(input: UpdateReviewRequest): Promise<Review>;
  deleteReview(id: string): Promise<void>;
  getRatingSummary(productId: string): Promise<RatingSummary>;
}

export class HttpReviewRepository implements ReviewRepository {
  constructor(private readonly api: HttpReviewApi = new HttpReviewApi()) {}

  async getReviews(params: ReviewListParams): Promise<ReviewListResult> {
    const response = await this.api.getReviews(params.productId, {
      page: params.page,
      limit: params.limit,
    });
    const validated = reviewListApiResponseSchema.parse(response);
    return mapReviewListApiResponseToResult(validated);
  }

  async createReview(input: CreateReviewRequest): Promise<Review> {
    const payload = createReviewApiRequestSchema.parse({
      rating: input.rating,
      title: input.title,
      comment: input.comment,
    });
    const response = await this.api.createReview(input.productId, payload);
    const validated = reviewApiResponseSchema.parse(response);
    return mapReviewApiResponseToReview(validated);
  }

  async updateReview(input: UpdateReviewRequest): Promise<Review> {
    const payload = updateReviewApiRequestSchema.parse({
      rating: input.rating,
      title: input.title,
      comment: input.comment,
    });
    const response = await this.api.updateReview(input.id, payload);
    const validated = reviewApiResponseSchema.parse(response);
    return mapReviewApiResponseToReview(validated);
  }

  async deleteReview(id: string): Promise<void> {
    await this.api.deleteReview(id);
  }

  async getRatingSummary(productId: string): Promise<RatingSummary> {
    const response = await this.api.getRatingSummary(productId);
    const validated = ratingSummaryApiResponseSchema.parse(response);
    return mapRatingSummaryApiResponseToSummary(validated);
  }
}
