export type Review = {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string | null;
  rating: number;
  title: string;
  comment: string;
  verifiedPurchase: boolean;
  createdAt: string;
  updatedAt: string;
};

export type RatingDistributionCounts = {
  1: number;
  2: number;
  3: number;
  4: number;
  5: number;
};

export type RatingSummary = {
  averageRating: number;
  totalReviews: number;
  distribution: RatingDistributionCounts;
};

export type ReviewListParams = {
  productId: string;
  page: number;
  limit: number;
};

export type ReviewListResult = {
  items: Review[];
  page: number;
  limit: number;
  totalItems: number;
  totalPages: number;
};

export type CreateReviewRequest = {
  productId: string;
  rating: number;
  title: string;
  comment: string;
};

export type UpdateReviewRequest = {
  id: string;
  rating: number;
  title: string;
  comment: string;
};

export type ReviewMutationContext = {
  previousReviews: ReviewListResult | undefined;
  previousSummary: RatingSummary | undefined;
  productId: string;
  page: number;
  limit: number;
};
