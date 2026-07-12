"use client";

import Link from "next/link";
import { useCallback, useState } from "react";

import { buttonVariants } from "@/components/ui/button";
import { useCurrentUser } from "@/features/auth/hooks";
import { AUTH_ROUTES } from "@/features/auth/constants";
import { authTokenManager } from "@/shared/api/auth/token-manager";
import { DeleteReviewDialog } from "@/features/reviews/components/delete-review-dialog";
import { EditReviewDialog } from "@/features/reviews/components/edit-review-dialog";
import { EmptyReviews } from "@/features/reviews/components/empty-reviews";
import { Pagination } from "@/features/reviews/components/pagination";
import { RatingDistribution } from "@/features/reviews/components/rating-distribution";
import { RatingSummary } from "@/features/reviews/components/rating-summary";
import { ReviewErrorState } from "@/features/reviews/components/review-error-state";
import { ReviewList } from "@/features/reviews/components/review-list";
import { ReviewSkeleton } from "@/features/reviews/components/review-skeleton";
import { WriteReviewButton } from "@/features/reviews/components/write-review-button";
import { WriteReviewDialog } from "@/features/reviews/components/write-review-dialog";
import {
  REVIEW_DEFAULT_LIMIT,
  REVIEW_DEFAULT_PAGE,
  REVIEW_MAX_LIMIT,
  REVIEWS_LABELS,
} from "@/features/reviews/constants";
import { useRatingSummary, useReviews } from "@/features/reviews/hooks";
import type { Review, ReviewListResult, RatingSummary as RatingSummaryData } from "@/features/reviews/types";
import { cn } from "@/lib/utils";

type ReviewsSectionProps = {
  productId: string;
  page?: number;
  limit?: number;
  initialReviews?: ReviewListResult;
  initialRatingSummary?: RatingSummaryData;
  className?: string;
};

function ReviewsSection({
  productId,
  page: initialPage = REVIEW_DEFAULT_PAGE,
  limit = REVIEW_DEFAULT_LIMIT,
  initialReviews,
  initialRatingSummary,
  className,
}: ReviewsSectionProps) {
  const [page, setPage] = useState(initialPage);
  const [isWriteDialogOpen, setIsWriteDialogOpen] = useState(false);
  const [reviewToEdit, setReviewToEdit] = useState<Review | null>(null);
  const [reviewToDelete, setReviewToDelete] = useState<Review | null>(null);

  const isAuthenticated = authTokenManager.hasAccessToken();
  const { data: currentUser } = useCurrentUser({ enabled: isAuthenticated });

  const {
    data: reviewsResult,
    isLoading: isReviewsLoading,
    isError: isReviewsError,
    error: reviewsError,
    refetch: refetchReviews,
  } = useReviews({
    productId,
    page,
    limit,
    initialData: page === initialPage ? initialReviews : undefined,
  });

  const {
    data: ratingSummary,
    isLoading: isSummaryLoading,
    isError: isSummaryError,
    error: summaryError,
    refetch: refetchSummary,
  } = useRatingSummary(productId, true, initialRatingSummary);

  const isLoading =
    (isReviewsLoading && !initialReviews) ||
    (isSummaryLoading && !initialRatingSummary);
  const isError = isReviewsError || isSummaryError;
  const error = reviewsError ?? summaryError;

  const handleRetry = useCallback(() => {
    void refetchReviews();
    void refetchSummary();
  }, [refetchReviews, refetchSummary]);

  const openWriteDialog = useCallback(() => {
    setIsWriteDialogOpen(true);
  }, []);

  const closeWriteDialog = useCallback(() => {
    setIsWriteDialogOpen(false);
  }, []);

  const openEditDialog = useCallback((review: Review) => {
    setReviewToEdit(review);
  }, []);

  const closeEditDialog = useCallback(() => {
    setReviewToEdit(null);
  }, []);

  const openDeleteDialog = useCallback((review: Review) => {
    setReviewToDelete(review);
  }, []);

  const closeDeleteDialog = useCallback(() => {
    setReviewToDelete(null);
  }, []);

  const handlePageChange = useCallback((nextPage: number) => {
    setPage(nextPage);
  }, []);

  const currentUserId = currentUser?.id;

  const { data: existingUserReview } = useReviews({
    productId,
    page: REVIEW_DEFAULT_PAGE,
    limit: REVIEW_MAX_LIMIT,
    enabled: isAuthenticated,
  });

  const hasUserReview = Boolean(
    currentUserId &&
      existingUserReview?.items.some((review) => review.userId === currentUserId),
  );

  const writeReviewAction = isAuthenticated ? (
    <WriteReviewButton onClick={openWriteDialog} disabled={hasUserReview} />
  ) : (
    <Link
      href={AUTH_ROUTES.login}
      className={buttonVariants({ variant: "outline" })}
    >
      {REVIEWS_LABELS.signInToReview}
    </Link>
  );

  if (isLoading) {
    return <ReviewSkeleton className={className} />;
  }

  if (isError) {
    return (
      <ReviewErrorState
        error={error}
        onRetry={handleRetry}
        className={className}
      />
    );
  }

  const reviews = reviewsResult?.items ?? [];
  const summary = ratingSummary ?? {
    averageRating: 0,
    totalReviews: 0,
    distribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
  };

  return (
    <section
      data-slot="reviews-section"
      aria-labelledby="reviews-section-heading"
      className={cn("space-y-6", className)}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="reviews-section-heading" className="text-lg font-semibold">
          {REVIEWS_LABELS.sectionTitle}
        </h2>
        {writeReviewAction}
      </div>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,18rem)_minmax(0,1fr)]">
        <aside className="space-y-4">
          <RatingSummary
            averageRating={summary.averageRating}
            totalReviews={summary.totalReviews}
          />
          {summary.totalReviews > 0 ? (
            <RatingDistribution
              distribution={summary.distribution}
              totalReviews={summary.totalReviews}
            />
          ) : null}
        </aside>

        <div className="space-y-6">
          {reviews.length === 0 ? (
            <EmptyReviews action={writeReviewAction} />
          ) : (
            <>
              <ReviewList
                reviews={reviews}
                currentUserId={isAuthenticated ? currentUserId : undefined}
                onEditReview={openEditDialog}
                onDeleteReview={openDeleteDialog}
              />
              <Pagination
                currentPage={reviewsResult?.page ?? REVIEW_DEFAULT_PAGE}
                totalPages={reviewsResult?.totalPages ?? 0}
                onPageChange={handlePageChange}
              />
            </>
          )}
        </div>
      </div>

      <WriteReviewDialog
        isOpen={isWriteDialogOpen}
        productId={productId}
        page={page}
        limit={REVIEW_DEFAULT_LIMIT}
        onClose={closeWriteDialog}
      />

      <EditReviewDialog
        isOpen={Boolean(reviewToEdit)}
        review={reviewToEdit}
        productId={productId}
        page={page}
        limit={REVIEW_DEFAULT_LIMIT}
        onClose={closeEditDialog}
      />

      <DeleteReviewDialog
        isOpen={Boolean(reviewToDelete)}
        review={reviewToDelete}
        productId={productId}
        page={page}
        limit={REVIEW_DEFAULT_LIMIT}
        onClose={closeDeleteDialog}
      />
    </section>
  );
}

export { ReviewsSection };
