"use client";

import { ReviewCard } from "@/features/reviews/components/review-card";
import { REVIEWS_LABELS } from "@/features/reviews/constants";
import type { Review } from "@/features/reviews/types";
import { cn } from "@/lib/utils";

type ReviewListProps = {
  reviews: Review[];
  currentUserId?: string;
  onEditReview?: (review: Review) => void;
  onDeleteReview?: (review: Review) => void;
  className?: string;
};

function ReviewList({
  reviews,
  currentUserId,
  onEditReview,
  onDeleteReview,
  className,
}: ReviewListProps) {
  if (reviews.length === 0) {
    return null;
  }

  return (
    <ul
      data-slot="review-list"
      aria-label={REVIEWS_LABELS.reviewListLabel}
      className={cn("space-y-4", className)}
    >
      {reviews.map((review) => (
        <li key={review.id}>
          <ReviewCard
            review={review}
            isOwner={Boolean(currentUserId && review.userId === currentUserId)}
            onEdit={onEditReview}
            onDelete={onDeleteReview}
          />
        </li>
      ))}
    </ul>
  );
}

export { ReviewList };
