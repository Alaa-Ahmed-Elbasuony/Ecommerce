import { StarRating } from "@/features/reviews/components/star-rating";
import { REVIEWS_LABELS } from "@/features/reviews/constants";
import { cn } from "@/lib/utils";

type RatingSummaryProps = {
  averageRating: number;
  totalReviews: number;
  className?: string;
};

function RatingSummary({
  averageRating,
  totalReviews,
  className,
}: RatingSummaryProps) {
  const roundedRating = Math.round(averageRating * 10) / 10;

  return (
    <div
      data-slot="rating-summary"
      aria-label={REVIEWS_LABELS.ratingSummaryLabel}
      className={cn("flex flex-wrap items-center gap-2", className)}
    >
      <StarRating value={averageRating} readOnly size="sm" />
      <p className="text-sm font-medium">
        {roundedRating}
        <span className="text-muted-foreground font-normal">
          {" "}
          ({totalReviews} review{totalReviews === 1 ? "" : "s"})
        </span>
      </p>
    </div>
  );
}

export { RatingSummary };
