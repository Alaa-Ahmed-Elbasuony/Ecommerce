export const REVIEWS_QUERY_KEYS = {
  all: ["reviews"] as const,
  lists: () => [...REVIEWS_QUERY_KEYS.all, "list"] as const,
  list: (productId: string, page: number, limit: number) =>
    [...REVIEWS_QUERY_KEYS.lists(), productId, page, limit] as const,
  summaries: () => [...REVIEWS_QUERY_KEYS.all, "summary"] as const,
  summary: (productId: string) =>
    [...REVIEWS_QUERY_KEYS.summaries(), productId] as const,
} as const;

export const REVIEWS_MUTATION_KEYS = {
  create: (productId: string) =>
    [...REVIEWS_QUERY_KEYS.all, "create", productId] as const,
  update: (reviewId: string) =>
    [...REVIEWS_QUERY_KEYS.all, "update", reviewId] as const,
  delete: (reviewId: string) =>
    [...REVIEWS_QUERY_KEYS.all, "delete", reviewId] as const,
} as const;

export const REVIEW_DEFAULT_PAGE = 1;
export const REVIEW_DEFAULT_LIMIT = 5;
export const REVIEW_MAX_LIMIT = 20;

export const REVIEW_QUERY_STALE_TIME_MS = 60_000;
export const REVIEW_QUERY_RETRY_COUNT = 2;

export const REVIEW_MOCK_STORAGE_KEY = "ecommerce:reviews";
export const REVIEW_MOCK_NETWORK_DELAY_MS = 350;

export const REVIEW_RATING_MIN = 1;
export const REVIEW_RATING_MAX = 5;

export const REVIEW_TITLE_MIN_LENGTH = 3;
export const REVIEW_TITLE_MAX_LENGTH = 100;
export const REVIEW_COMMENT_MIN_LENGTH = 10;
export const REVIEW_COMMENT_MAX_LENGTH = 1000;

export const REVIEWS_LABELS = {
  sectionTitle: "Customer Reviews",
  writeReview: "Write a review",
  editReview: "Edit review",
  deleteReview: "Delete review",
  saveReview: "Submit review",
  updateReview: "Update review",
  savingReview: "Submitting review",
  updatingReview: "Updating review",
  cancel: "Cancel",
  close: "Close",
  retry: "Try again",
  loading: "Loading reviews",
  emptyTitle: "No reviews yet",
  emptyDescription:
    "Be the first to share your experience with this product.",
  errorTitle: "Unable to load reviews",
  deleteTitle: "Delete review",
  deleteDescription:
    "This review will be permanently removed. This action cannot be undone.",
  confirmDelete: "Delete review",
  deleting: "Deleting",
  edit: "Edit",
  delete: "Delete",
  verifiedPurchase: "Verified purchase",
  signInToReview: "Sign in to write a review",
  reviewCreated: "Your review was submitted successfully.",
  reviewUpdated: "Your review was updated successfully.",
  reviewDeleted: "Your review was deleted successfully.",
  writeReviewTitle: "Write a review",
  editReviewTitle: "Edit your review",
  rating: "Rating",
  title: "Review title",
  comment: "Your review",
  reviewListLabel: "Customer reviews list",
  paginationLabel: "Reviews pagination",
  unauthorizedTitle: "Sign in required",
  unauthorizedDescription: "Please sign in to write or manage your reviews.",
  goToSignIn: "Sign in",
  ratingSummaryLabel: "Rating summary",
  ratingDistributionLabel: "Rating distribution",
} as const;
