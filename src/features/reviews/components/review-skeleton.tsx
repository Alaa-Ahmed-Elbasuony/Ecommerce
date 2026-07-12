import { Skeleton } from "@/components/ui/skeleton";
import { REVIEWS_LABELS } from "@/features/reviews/constants";
import { cn } from "@/lib/utils";

type ReviewCardSkeletonProps = {
  className?: string;
};

function ReviewCardSkeleton({ className }: ReviewCardSkeletonProps) {
  return (
    <div
      data-slot="review-card-skeleton"
      aria-busy="true"
      className={cn("border-border space-y-4 rounded-xl border p-4", className)}
    >
      <div className="flex items-center gap-3">
        <Skeleton className="size-10 rounded-full" />
        <div className="space-y-2">
          <Skeleton className="h-4 w-28" />
          <Skeleton className="h-3 w-36" />
        </div>
      </div>
      <Skeleton className="h-4 w-40" />
      <Skeleton className="h-16 w-full" />
    </div>
  );
}

type RatingSkeletonProps = {
  className?: string;
};

function RatingSkeleton({ className }: RatingSkeletonProps) {
  return (
    <div
      data-slot="rating-skeleton"
      aria-busy="true"
      className={cn("space-y-3", className)}
    >
      <Skeleton className="h-5 w-40" />
      {Array.from({ length: 5 }, (_, index) => (
        <Skeleton key={`rating-skeleton-${index}`} className="h-3 w-full" />
      ))}
    </div>
  );
}

type ReviewFormSkeletonProps = {
  className?: string;
};

function ReviewFormSkeleton({ className }: ReviewFormSkeletonProps) {
  return (
    <div
      data-slot="review-form-skeleton"
      aria-busy="true"
      className={cn("space-y-4", className)}
    >
      <Skeleton className="h-5 w-24" />
      <Skeleton className="h-10 w-full" />
      <Skeleton className="h-10 w-full" />
      <Skeleton className="h-24 w-full" />
      <Skeleton className="h-10 w-32" />
    </div>
  );
}

type ReviewSkeletonProps = {
  className?: string;
};

function ReviewSkeleton({ className }: ReviewSkeletonProps) {
  return (
    <div
      data-slot="review-skeleton"
      aria-busy="true"
      aria-label={REVIEWS_LABELS.loading}
      className={cn("space-y-6", className)}
    >
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
        <RatingSkeleton />
        <div className="space-y-4">
          {Array.from({ length: 3 }, (_, index) => (
            <ReviewCardSkeleton key={`review-skeleton-card-${index}`} />
          ))}
        </div>
      </div>
    </div>
  );
}

export {
  RatingSkeleton,
  ReviewCardSkeleton,
  ReviewFormSkeleton,
  ReviewSkeleton,
};
