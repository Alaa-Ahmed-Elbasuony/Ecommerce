import { Star } from "lucide-react";

import { cn } from "@/lib/utils";

type ProductRatingProps = {
  averageRating: number;
  reviewCount: number;
  className?: string;
};

function ProductRating({
  averageRating,
  reviewCount,
  className,
}: ProductRatingProps) {
  const roundedRating = Math.round(averageRating * 10) / 10;

  return (
    <div
      data-slot="product-rating"
      className={cn("flex items-center gap-1.5", className)}
      aria-label={`Rated ${roundedRating} out of 5 stars based on ${reviewCount} reviews`}
    >
      <div className="flex items-center" aria-hidden>
        {Array.from({ length: 5 }, (_, index) => {
          const fillPercentage = Math.min(
            Math.max(averageRating - index, 0),
            1,
          );

          return (
            <span key={index} className="relative inline-flex size-3.5">
              <Star className="text-muted-foreground/40 size-3.5" />
              <span
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${fillPercentage * 100}%` }}
              >
                <Star className="text-amber-500 size-3.5 fill-current" />
              </span>
            </span>
          );
        })}
      </div>
      <span className="text-muted-foreground text-xs">
        {roundedRating} ({reviewCount})
      </span>
    </div>
  );
}

export { ProductRating };
