import { Separator } from "@/components/ui/separator";
import { GallerySkeleton } from "@/features/products/components/product-gallery/gallery-skeleton";
import { InfoSkeleton } from "@/features/products/components/product-info/info-skeleton";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

type ProductDetailsSkeletonProps = {
  className?: string;
};

function ProductDetailsSkeleton({ className }: ProductDetailsSkeletonProps) {
  return (
    <div
      data-slot="product-details-skeleton"
      className={cn("flex flex-col gap-10", className)}
      aria-busy
      aria-label="Loading product details"
    >
      <Skeleton className="h-4 w-64" />

      <div className="grid gap-10 lg:grid-cols-2 lg:gap-12">
        <GallerySkeleton />
        <InfoSkeleton />
      </div>

      <Separator />

      <div className="grid gap-10 lg:grid-cols-2 lg:gap-12">
        <div className="space-y-3">
          <Skeleton className="h-6 w-32" />
          <Skeleton className="h-24 w-full" />
        </div>
        <div className="space-y-3">
          <Skeleton className="h-6 w-40" />
          <Skeleton className="h-40 w-full" />
        </div>
      </div>

      <div className="space-y-4">
        <Skeleton className="h-6 w-48" />
        <Skeleton className="h-28 w-full" />
        <Skeleton className="h-28 w-full" />
      </div>
    </div>
  );
}

export { ProductDetailsSkeleton };
