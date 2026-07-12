import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

type CategorySkeletonProps = {
  className?: string;
};

function CategorySkeleton({ className }: CategorySkeletonProps) {
  return (
    <div
      data-slot="category-skeleton"
      aria-hidden
      className={cn(
        "border-border bg-card flex flex-col overflow-hidden rounded-xl border shadow-sm",
        className,
      )}
    >
      <Skeleton className="aspect-[4/3] w-full rounded-none" />
      <div className="flex flex-col gap-3 p-4">
        <Skeleton className="h-8 w-8 rounded-lg" />
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-2/3" />
        <Skeleton className="h-3 w-24" />
      </div>
    </div>
  );
}

export { CategorySkeleton };
