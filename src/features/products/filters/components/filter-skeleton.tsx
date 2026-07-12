import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

type FilterSkeletonProps = {
  className?: string;
};

function FilterSkeleton({ className }: FilterSkeletonProps) {
  return (
    <div
      data-slot="filter-skeleton"
      aria-hidden
      className={cn("flex flex-col gap-6", className)}
    >
      {Array.from({ length: 4 }).map((_, index) => (
        <div key={index} className="space-y-3">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-8 w-full" />
          <Skeleton className="h-8 w-full" />
        </div>
      ))}
    </div>
  );
}

export { FilterSkeleton };
