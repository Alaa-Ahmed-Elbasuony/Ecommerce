import { StarRating } from "@/features/reviews/components/star-rating";
import { REVIEWS_LABELS } from "@/features/reviews/constants";
import type { RatingDistributionCounts } from "@/features/reviews/types";
import { getDistributionPercentage } from "@/features/reviews/utils";
import { cn } from "@/lib/utils";

type RatingDistributionProps = {
  distribution: RatingDistributionCounts;
  totalReviews: number;
  className?: string;
};

const STAR_LEVELS = [5, 4, 3, 2, 1] as const;

function RatingDistribution({
  distribution,
  totalReviews,
  className,
}: RatingDistributionProps) {
  return (
    <div
      data-slot="rating-distribution"
      aria-label={REVIEWS_LABELS.ratingDistributionLabel}
      className={cn("space-y-2", className)}
    >
      {STAR_LEVELS.map((level) => {
        const count = distribution[level];
        const percentage = getDistributionPercentage(count, totalReviews);

        return (
          <div key={level} className="flex items-center gap-3">
            <div className="flex w-16 items-center gap-1 text-sm">
              <span>{level}</span>
              <StarRating value={level} readOnly size="sm" aria-label={`${level} stars`} />
            </div>
            <div className="bg-muted h-2 flex-1 overflow-hidden rounded-full">
              <div
                className="bg-amber-500 h-full rounded-full transition-all"
                style={{ width: `${percentage}%` }}
                role="presentation"
              />
            </div>
            <span className="text-muted-foreground w-8 text-right text-xs">
              {count}
            </span>
          </div>
        );
      })}
    </div>
  );
}

export { RatingDistribution };
