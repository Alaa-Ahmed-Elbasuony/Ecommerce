import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

type ProductSkeletonProps = {
  className?: string;
};

function ProductSkeleton({ className }: ProductSkeletonProps) {
  return (
    <div
      data-slot="product-skeleton"
      aria-hidden
      className={cn(
        "border-border bg-card flex flex-col overflow-hidden rounded-xl border shadow-sm",
        className,
      )}
    >
      <Skeleton className="aspect-square w-full rounded-none" />
      <div className="flex flex-col gap-3 p-4">
        <Skeleton className="h-3 w-16" />
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-2/3" />
        <Skeleton className="h-3 w-24" />
        <Skeleton className="h-5 w-20" />
      </div>
    </div>
  );
}

export { ProductSkeleton };
