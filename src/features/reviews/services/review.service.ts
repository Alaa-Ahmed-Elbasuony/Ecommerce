import { reviewRepository } from "@/features/reviews/repository";
import {
  createReviewRequestSchema,
  reviewListParamsSchema,
  updateReviewRequestSchema,
} from "@/features/reviews/schemas";
import type {
  CreateReviewRequest,
  RatingSummary,
  Review,
  ReviewListParams,
  ReviewListResult,
  UpdateReviewRequest,
} from "@/features/reviews/types";
import { ReviewBusinessError } from "@/features/reviews/utils/review-errors";
import { authTokenManager } from "@/shared/api/auth/token-manager";
import { isUnauthorizedError } from "@/shared/api/errors";

export class ReviewService {
  constructor(private readonly repository = reviewRepository) {}

  private assertAuthenticated(): void {
    if (!authTokenManager.hasAccessToken()) {
      throw new ReviewBusinessError(
        "unauthorized",
        "Please sign in to manage reviews.",
      );
    }
  }

  private mapRepositoryError(
    error: unknown,
    fallbackCode: ReviewBusinessError["code"],
    fallbackMessage: string,
  ): never {
    if (error instanceof ReviewBusinessError) {
      throw error;
    }

    if (isUnauthorizedError(error)) {
      throw new ReviewBusinessError(
        "unauthorized",
        "Please sign in to manage reviews.",
      );
    }

    throw new ReviewBusinessError(fallbackCode, fallbackMessage);
  }

  async getReviews(params: ReviewListParams): Promise<ReviewListResult> {
    const validated = reviewListParamsSchema.parse(params);

    try {
      return await this.repository.getReviews(validated);
    } catch (error) {
      this.mapRepositoryError(
        error,
        "load_failed",
        "Unable to load reviews right now. Please try again.",
      );
    }
  }

  async getRatingSummary(productId: string): Promise<RatingSummary> {
    const validatedProductId = reviewListParamsSchema
      .pick({ productId: true })
      .parse({ productId }).productId;

    try {
      return await this.repository.getRatingSummary(validatedProductId);
    } catch (error) {
      this.mapRepositoryError(
        error,
        "summary_failed",
        "Unable to load rating summary right now. Please try again.",
      );
    }
  }

  async createReview(input: CreateReviewRequest): Promise<Review> {
    this.assertAuthenticated();
    const validated = createReviewRequestSchema.parse(input);

    try {
      return await this.repository.createReview(validated);
    } catch (error) {
      this.mapRepositoryError(
        error,
        "create_failed",
        "Unable to submit your review right now. Please try again.",
      );
    }
  }

  async updateReview(input: UpdateReviewRequest): Promise<Review> {
    this.assertAuthenticated();
    const validated = updateReviewRequestSchema.parse(input);

    try {
      return await this.repository.updateReview(validated);
    } catch (error) {
      this.mapRepositoryError(
        error,
        "update_failed",
        "Unable to update your review right now. Please try again.",
      );
    }
  }

  async deleteReview(id: string): Promise<void> {
    this.assertAuthenticated();

    if (!id.trim()) {
      throw new ReviewBusinessError(
        "validation_failed",
        "A valid review id is required.",
      );
    }

    try {
      await this.repository.deleteReview(id);
    } catch (error) {
      this.mapRepositoryError(
        error,
        "delete_failed",
        "Unable to delete your review right now. Please try again.",
      );
    }
  }
}

export const reviewService = new ReviewService();
