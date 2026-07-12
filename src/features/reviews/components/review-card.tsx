"use client";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { StarRating } from "@/features/reviews/components/star-rating";
import { VerifiedPurchaseBadge } from "@/features/reviews/components/verified-purchase-badge";
import { REVIEWS_LABELS } from "@/features/reviews/constants";
import type { Review } from "@/features/reviews/types";
import { formatReviewDate, getReviewInitials } from "@/features/reviews/utils";
import { cn } from "@/lib/utils";

type ReviewCardProps = {
  review: Review;
  isOwner?: boolean;
  onEdit?: (review: Review) => void;
  onDelete?: (review: Review) => void;
  className?: string;
};

function ReviewCard({
  review,
  isOwner = false,
  onEdit,
  onDelete,
  className,
}: ReviewCardProps) {
  return (
    <article
      data-slot="review-card"
      aria-labelledby={`review-title-${review.id}`}
      className={cn(
        "border-border space-y-3 rounded-xl border p-4",
        className,
      )}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <Avatar className="size-10">
            {review.userAvatar ? (
              <AvatarImage src={review.userAvatar} alt={review.userName} />
            ) : null}
            <AvatarFallback aria-hidden>
              {getReviewInitials(review.userName)}
            </AvatarFallback>
          </Avatar>

          <div className="space-y-1">
            <p className="text-sm font-medium">{review.userName}</p>
            <div className="flex flex-wrap items-center gap-2">
              <StarRating
                value={review.rating}
                readOnly
                size="sm"
                aria-label={`Rated ${review.rating} out of 5`}
              />
              <time
                dateTime={review.createdAt}
                className="text-muted-foreground text-xs"
              >
                {formatReviewDate(review.createdAt)}
              </time>
            </div>
          </div>
        </div>

        {review.verifiedPurchase ? <VerifiedPurchaseBadge /> : null}
      </div>

      <div className="space-y-2">
        <h3 id={`review-title-${review.id}`} className="text-sm font-semibold">
          {review.title}
        </h3>
        <p className="text-muted-foreground text-sm leading-relaxed">
          {review.comment}
        </p>
      </div>

      {isOwner ? (
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => onEdit?.(review)}
          >
            {REVIEWS_LABELS.edit}
          </Button>
          <Button
            type="button"
            variant="destructive"
            size="sm"
            onClick={() => onDelete?.(review)}
          >
            {REVIEWS_LABELS.delete}
          </Button>
        </div>
      ) : null}
    </article>
  );
}

export { ReviewCard };
