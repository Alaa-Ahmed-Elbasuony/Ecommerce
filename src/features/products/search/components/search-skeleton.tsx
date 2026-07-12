import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

type SearchSkeletonProps = {
  className?: string;
};

function SearchSkeleton({ className }: SearchSkeletonProps) {
  return (
    <div
      data-slot="search-skeleton"
      aria-hidden
      className={cn("flex w-full items-center gap-2", className)}
    >
      <Skeleton className="h-9 flex-1 rounded-lg" />
      <Skeleton className="size-9 rounded-lg" />
    </div>
  );
}

export { SearchSkeleton };
