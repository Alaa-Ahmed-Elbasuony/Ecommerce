import { Skeleton } from "@/components/ui/skeleton";
import { OrderCardSkeleton } from "@/features/orders/components/order-card-skeleton";
import { ORDERS_LABELS } from "@/features/orders/constants";
import { cn } from "@/lib/utils";

type OrdersSkeletonProps = {
  count?: number;
  className?: string;
};

function OrdersSkeleton({ count = 6, className }: OrdersSkeletonProps) {
  return (
    <div
      data-slot="orders-skeleton"
      aria-busy="true"
      aria-label={ORDERS_LABELS.loading}
      className={cn("grid gap-4 sm:grid-cols-2 xl:grid-cols-3", className)}
    >
      {Array.from({ length: count }, (_, index) => (
        <OrderCardSkeleton key={`orders-skeleton-${index}`} />
      ))}
    </div>
  );
}

function TimelineSkeleton({ className }: { className?: string }) {
  return (
    <div
      data-slot="timeline-skeleton"
      aria-busy="true"
      aria-label={ORDERS_LABELS.loadingDetail}
      className={cn("space-y-4", className)}
    >
      {Array.from({ length: 4 }, (_, index) => (
        <div key={`timeline-skeleton-${index}`} className="flex gap-3">
          <Skeleton className="size-3 rounded-full" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-3 w-full" />
          </div>
        </div>
      ))}
    </div>
  );
}

function OrderDetailsSkeleton({ className }: { className?: string }) {
  return (
    <div
      data-slot="order-details-skeleton"
      aria-busy="true"
      aria-label={ORDERS_LABELS.loadingDetail}
      className={cn("space-y-8", className)}
    >
      <div className="space-y-3">
        <Skeleton className="h-8 w-64" />
        <Skeleton className="h-4 w-48" />
        <Skeleton className="h-6 w-28 rounded-md" />
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          <Skeleton className="h-40 w-full rounded-xl" />
          <Skeleton className="h-56 w-full rounded-xl" />
        </div>
        <div className="space-y-4">
          <Skeleton className="h-48 w-full rounded-xl" />
          <Skeleton className="h-40 w-full rounded-xl" />
          <Skeleton className="h-40 w-full rounded-xl" />
        </div>
      </div>
    </div>
  );
}

export { OrderDetailsSkeleton, OrdersSkeleton, TimelineSkeleton };
