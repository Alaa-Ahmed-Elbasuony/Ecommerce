import { cn } from "@/lib/utils";
import { CategorySkeleton } from "@/features/categories/components/category-skeleton";
import { CATEGORY_SKELETON_COUNT } from "@/features/categories/constants";

type CategoryGridSkeletonProps = {
  count?: number;
  className?: string;
};

function CategoryGridSkeleton({
  count = CATEGORY_SKELETON_COUNT,
  className,
}: CategoryGridSkeletonProps) {
  return (
    <div
      data-slot="category-grid-skeleton"
      aria-busy="true"
      aria-live="polite"
      aria-label="Loading categories"
      className={cn(
        "grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
        className,
      )}
    >
      {Array.from({ length: count }, (_, index) => (
        <CategorySkeleton key={index} />
      ))}
    </div>
  );
}

export { CategoryGridSkeleton };
