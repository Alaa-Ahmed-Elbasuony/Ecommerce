import { Skeleton } from "@/components/ui/skeleton";
import { RECENTLY_VIEWED_LABELS } from "@/features/recently-viewed/constants";
import { cn } from "@/lib/utils";

type RecentlyViewedSkeletonProps = {
  count?: number;
  className?: string;
};

function RecentlyViewedSkeleton({
  count = 4,
  className,
}: RecentlyViewedSkeletonProps) {
  return (
    <div
      data-slot="recently-viewed-skeleton"
      aria-busy="true"
      aria-label={RECENTLY_VIEWED_LABELS.loading}
      className={cn(
        "grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
        className,
      )}
    >
      {Array.from({ length: count }, (_, index) => (
        <div
          key={`recently-viewed-skeleton-${index}`}
          className="border-border bg-card overflow-hidden rounded-xl border"
        >
          <Skeleton className="aspect-square w-full rounded-none" />
          <div className="space-y-3 p-4">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-24" />
          </div>
        </div>
      ))}
    </div>
  );
}

function RecentlyViewedCarouselSkeleton() {
  return (
    <div
      data-slot="recently-viewed-carousel-skeleton"
      aria-busy="true"
      aria-label={RECENTLY_VIEWED_LABELS.loading}
      className="flex gap-4 overflow-hidden"
    >
      {Array.from({ length: 4 }, (_, index) => (
        <div
          key={`recently-viewed-carousel-skeleton-${index}`}
          className="border-border bg-card w-64 shrink-0 overflow-hidden rounded-xl border"
        >
          <Skeleton className="aspect-square w-full rounded-none" />
          <div className="space-y-3 p-4">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-20" />
          </div>
        </div>
      ))}
    </div>
  );
}

function RecentlyViewedPageSkeleton() {
  return <RecentlyViewedSkeleton count={6} />;
}

export {
  RecentlyViewedCarouselSkeleton,
  RecentlyViewedPageSkeleton,
  RecentlyViewedSkeleton,
};
