import { ProductGridSkeleton } from "@/features/products/components/product-grid-skeleton";
import { cn } from "@/lib/utils";

type ResultSkeletonProps = {
  count?: number;
  className?: string;
};

function ResultSkeleton({ count = 20, className }: ResultSkeletonProps) {
  return (
    <div data-slot="result-skeleton" className={cn("flex flex-col gap-8", className)}>
      <ProductGridSkeleton count={count} />
    </div>
  );
}

export { ResultSkeleton };
