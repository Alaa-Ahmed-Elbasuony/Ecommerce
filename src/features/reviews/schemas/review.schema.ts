import { z } from "zod";

import {
  REVIEW_COMMENT_MAX_LENGTH,
  REVIEW_COMMENT_MIN_LENGTH,
  REVIEW_DEFAULT_LIMIT,
  REVIEW_DEFAULT_PAGE,
  REVIEW_MAX_LIMIT,
  REVIEW_RATING_MAX,
  REVIEW_RATING_MIN,
  REVIEW_TITLE_MAX_LENGTH,
  REVIEW_TITLE_MIN_LENGTH,
} from "@/features/reviews/constants";

export const reviewRatingSchema = z
  .number()
  .int("Rating must be a whole number.")
  .min(REVIEW_RATING_MIN, "Please select a rating.")
  .max(REVIEW_RATING_MAX, "Rating cannot exceed 5 stars.");

export const reviewTitleSchema = z
  .string()
  .trim()
  .min(REVIEW_TITLE_MIN_LENGTH, `Title must be at least ${REVIEW_TITLE_MIN_LENGTH} characters.`)
  .max(REVIEW_TITLE_MAX_LENGTH, `Title must be at most ${REVIEW_TITLE_MAX_LENGTH} characters.`);

export const reviewCommentSchema = z
  .string()
  .trim()
  .min(
    REVIEW_COMMENT_MIN_LENGTH,
    `Comment must be at least ${REVIEW_COMMENT_MIN_LENGTH} characters.`,
  )
  .max(
    REVIEW_COMMENT_MAX_LENGTH,
    `Comment must be at most ${REVIEW_COMMENT_MAX_LENGTH} characters.`,
  );

export const reviewFormSchema = z.object({
  rating: reviewRatingSchema,
  title: reviewTitleSchema,
  comment: reviewCommentSchema,
});

export const reviewListParamsSchema = z.object({
  productId: z.string().trim().min(1, "Product id is required."),
  page: z.coerce.number().int().min(1).default(REVIEW_DEFAULT_PAGE),
  limit: z.coerce
    .number()
    .int()
    .min(1)
    .max(REVIEW_MAX_LIMIT)
    .default(REVIEW_DEFAULT_LIMIT),
});

export const createReviewRequestSchema = reviewFormSchema.extend({
  productId: z.string().trim().min(1, "Product id is required."),
});

export const updateReviewRequestSchema = reviewFormSchema.extend({
  id: z.string().trim().min(1, "Review id is required."),
});

export const reviewApiResponseSchema = z.object({
  id: z.string().min(1),
  userId: z.string().min(1),
  userName: z.string().min(1),
  userAvatar: z.string().nullable(),
  rating: reviewRatingSchema,
  title: reviewTitleSchema,
  comment: reviewCommentSchema,
  verifiedPurchase: z.boolean(),
  createdAt: z.string().min(1),
  updatedAt: z.string().min(1),
});

export const reviewListApiResponseSchema = z.object({
  items: z.array(reviewApiResponseSchema),
  page: z.number().int().min(1),
  limit: z.number().int().min(1),
  totalItems: z.number().int().nonnegative(),
  totalPages: z.number().int().nonnegative(),
});

export const ratingDistributionApiSchema = z.object({
  1: z.number().int().nonnegative(),
  2: z.number().int().nonnegative(),
  3: z.number().int().nonnegative(),
  4: z.number().int().nonnegative(),
  5: z.number().int().nonnegative(),
});

export const ratingSummaryApiResponseSchema = z.object({
  averageRating: z.number().min(0).max(5),
  totalReviews: z.number().int().nonnegative(),
  distribution: ratingDistributionApiSchema,
});

export const createReviewApiRequestSchema = z.object({
  rating: reviewRatingSchema,
  title: reviewTitleSchema,
  comment: reviewCommentSchema,
});

export const updateReviewApiRequestSchema = createReviewApiRequestSchema;

export type ReviewFormValues = z.infer<typeof reviewFormSchema>;
export type ReviewApiResponse = z.infer<typeof reviewApiResponseSchema>;
export type ReviewListApiResponse = z.infer<typeof reviewListApiResponseSchema>;
export type RatingSummaryApiResponse = z.infer<
  typeof ratingSummaryApiResponseSchema
>;
export type CreateReviewApiRequest = z.infer<typeof createReviewApiRequestSchema>;
export type UpdateReviewApiRequest = z.infer<typeof updateReviewApiRequestSchema>;
