import { Skeleton } from "@/components/ui/skeleton";
import { CHECKOUT_LABELS } from "@/features/checkout/constants";
import { cn } from "@/lib/utils";

type OrderSummarySkeletonProps = {
  className?: string;
};

function OrderSummarySkeleton({ className }: OrderSummarySkeletonProps) {
  return (
    <div
      data-slot="order-summary-skeleton"
      aria-busy="true"
      aria-label={CHECKOUT_LABELS.loading}
      className={cn("border-border bg-card space-y-4 rounded-xl border p-4", className)}
    >
      <Skeleton className="h-5 w-32" />
      {Array.from({ length: 3 }, (_, index) => (
        <div key={`order-summary-skeleton-${index}`} className="flex gap-3">
          <Skeleton className="size-12 rounded-md" />
          <div className="flex flex-1 flex-col gap-2">
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-3 w-16" />
          </div>
        </div>
      ))}
      <Skeleton className="h-px w-full" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-5 w-full" />
    </div>
  );
}

function CheckoutSkeleton() {
  return (
    <div
      data-slot="checkout-skeleton"
      aria-busy="true"
      aria-label={CHECKOUT_LABELS.loading}
      className="grid gap-8 lg:grid-cols-[1fr_360px]"
    >
      <div className="space-y-4">
        <Skeleton className="h-8 w-64" />
        <Skeleton className="h-40 w-full" />
        <Skeleton className="h-40 w-full" />
      </div>
      <OrderSummarySkeleton />
    </div>
  );
}

export { CheckoutSkeleton, OrderSummarySkeleton };
