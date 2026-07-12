import { ProductRating } from "@/features/products/components/product-rating";
import { cn } from "@/lib/utils";

type RatingSummaryProps = {
  averageRating: number;
  reviewCount: number;
  className?: string;
};

function RatingSummary({
  averageRating,
  reviewCount,
  className,
}: RatingSummaryProps) {
  return (
    <div data-slot="rating-summary" className={cn(className)}>
      <ProductRating
        averageRating={averageRating}
        reviewCount={reviewCount}
        className="text-sm"
      />
    </div>
  );
}

export { RatingSummary };
