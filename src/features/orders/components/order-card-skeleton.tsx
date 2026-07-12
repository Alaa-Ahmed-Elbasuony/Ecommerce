import { Skeleton } from "@/components/ui/skeleton";
import { ORDERS_LABELS } from "@/features/orders/constants";
import { cn } from "@/lib/utils";

type OrderCardSkeletonProps = {
  className?: string;
};

function OrderCardSkeleton({ className }: OrderCardSkeletonProps) {
  return (
    <div
      data-slot="order-card-skeleton"
      aria-busy="true"
      aria-label={ORDERS_LABELS.loading}
      className={cn(
        "border-border bg-card space-y-4 rounded-xl border p-4",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-2">
          <Skeleton className="h-3 w-24" />
          <Skeleton className="h-5 w-32" />
        </div>
        <Skeleton className="h-5 w-20 rounded-md" />
      </div>
      <Skeleton className="h-4 w-40" />
      <div className="flex gap-2">
        <Skeleton className="size-10 rounded-md" />
        <Skeleton className="size-10 rounded-md" />
        <Skeleton className="size-10 rounded-md" />
      </div>
      <div className="flex items-center justify-between">
        <Skeleton className="h-5 w-20" />
        <Skeleton className="h-4 w-24" />
      </div>
    </div>
  );
}

export { OrderCardSkeleton };
