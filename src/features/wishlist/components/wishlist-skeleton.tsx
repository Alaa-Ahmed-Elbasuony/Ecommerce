import { Skeleton } from "@/components/ui/skeleton";
import { WISHLIST_LABELS } from "@/features/wishlist/constants";
import { cn } from "@/lib/utils";

type WishlistSkeletonProps = {
  count?: number;
  className?: string;
};

function WishlistSkeleton({ count = 6, className }: WishlistSkeletonProps) {
  return (
    <div
      data-slot="wishlist-skeleton"
      aria-busy="true"
      aria-label={WISHLIST_LABELS.loading}
      className={cn(
        "grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
        className,
      )}
    >
      {Array.from({ length: count }, (_, index) => (
        <div
          key={`wishlist-skeleton-${index}`}
          className="border-border bg-card overflow-hidden rounded-xl border"
        >
          <Skeleton className="aspect-square w-full rounded-none" />
          <div className="space-y-3 p-4">
            <Skeleton className="h-3 w-20" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-4 w-24" />
          </div>
        </div>
      ))}
    </div>
  );
}

function WishlistPageLoading() {
  return <WishlistSkeleton count={6} />;
}

export { WishlistPageLoading, WishlistSkeleton };
