import { Skeleton } from "@/components/ui/skeleton";
import { CART_LABELS } from "@/features/cart/constants";
import { cn } from "@/lib/utils";

type CartSkeletonProps = {
  count?: number;
  className?: string;
};

function CartSkeleton({ count = 3, className }: CartSkeletonProps) {
  return (
    <div
      data-slot="cart-skeleton"
      aria-busy="true"
      aria-label={CART_LABELS.loading}
      className={cn("space-y-4", className)}
    >
      {Array.from({ length: count }, (_, index) => (
        <div
          key={`cart-skeleton-${index}`}
          className="border-border bg-card flex gap-4 rounded-xl border p-4"
        >
          <Skeleton className="size-24 shrink-0 rounded-lg" />
          <div className="flex flex-1 flex-col gap-3">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-3 w-1/3" />
            <Skeleton className="h-8 w-28" />
          </div>
          <Skeleton className="h-5 w-16" />
        </div>
      ))}
    </div>
  );
}

function MiniCartSkeleton() {
  return (
    <div
      data-slot="mini-cart-skeleton"
      aria-busy="true"
      aria-label={CART_LABELS.loading}
      className="space-y-3 p-4"
    >
      {Array.from({ length: 2 }, (_, index) => (
        <div key={`mini-cart-skeleton-${index}`} className="flex gap-3">
          <Skeleton className="size-12 rounded-md" />
          <div className="flex flex-1 flex-col gap-2">
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-3 w-16" />
          </div>
        </div>
      ))}
    </div>
  );
}

export { CartSkeleton, MiniCartSkeleton };
