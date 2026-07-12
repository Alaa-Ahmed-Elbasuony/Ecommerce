import { cn } from "@/lib/utils";
import { ProductSkeleton } from "@/features/products/components/product-skeleton";

type ProductGridSkeletonProps = {
  count?: number;
  className?: string;
};

function ProductGridSkeleton({
  count = 6,
  className,
}: ProductGridSkeletonProps) {
  return (
    <div
      data-slot="product-grid-skeleton"
      aria-busy="true"
      aria-live="polite"
      aria-label="Loading products"
      className={cn(
        "grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
        className,
      )}
    >
      {Array.from({ length: count }, (_, index) => (
        <ProductSkeleton key={index} />
      ))}
    </div>
  );
}

export { ProductGridSkeleton };
