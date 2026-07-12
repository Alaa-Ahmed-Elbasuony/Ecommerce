import { Star } from "lucide-react";

import { cn } from "@/lib/utils";
import { RatingSummary } from "@/features/products/components/product-info/rating-summary";
import type { ProductReviewsPreview } from "@/features/products/types";

type ReviewsPreviewProps = {
  reviewsPreview: ProductReviewsPreview;
  className?: string;
};

function ReviewsPreview({ reviewsPreview, className }: ReviewsPreviewProps) {
  if (reviewsPreview.reviewCount === 0) {
    return null;
  }

  return (
    <section
      data-slot="reviews-preview"
      aria-labelledby="reviews-preview-heading"
      className={cn("space-y-4", className)}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="reviews-preview-heading" className="text-lg font-semibold">
          Customer Reviews
        </h2>
        <RatingSummary
          averageRating={reviewsPreview.averageRating}
          reviewCount={reviewsPreview.reviewCount}
        />
      </div>

      <ul className="space-y-4" aria-label="Recent customer reviews">
        {reviewsPreview.items.map((review) => (
          <li
            key={review.id}
            className="border-border space-y-2 rounded-xl border p-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-medium">{review.authorName}</p>
              <div
                className="flex items-center gap-1"
                aria-label={`Rated ${review.rating} out of 5`}
              >
                {Array.from({ length: 5 }, (_, index) => (
                  <Star
                    key={index}
                    aria-hidden
                    className={cn(
                      "size-3.5",
                      index < Math.round(review.rating)
                        ? "fill-amber-500 text-amber-500"
                        : "text-muted-foreground/40",
                    )}
                  />
                ))}
              </div>
            </div>
            <h3 className="text-sm font-semibold">{review.title}</h3>
            <p className="text-muted-foreground text-sm">{review.excerpt}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export { ReviewsPreview };
