import { Skeleton } from "@/components/ui/skeleton";
import { ADDRESS_BOOK_LABELS } from "@/features/address-book/constants";
import { cn } from "@/lib/utils";

type AddressCardSkeletonProps = {
  className?: string;
};

function AddressCardSkeleton({ className }: AddressCardSkeletonProps) {
  return (
    <div
      data-slot="address-card-skeleton"
      aria-busy="true"
      className={cn("bg-card space-y-4 rounded-xl border p-6", className)}
    >
      <div className="flex items-center justify-between gap-4">
        <Skeleton className="h-5 w-32" />
        <div className="flex gap-2">
          <Skeleton className="h-6 w-24" />
          <Skeleton className="h-6 w-24" />
        </div>
      </div>
      <div className="space-y-2">
        <Skeleton className="h-4 w-40" />
        <Skeleton className="h-4 w-56" />
        <Skeleton className="h-4 w-full max-w-sm" />
        <Skeleton className="h-4 w-48" />
      </div>
      <div className="flex flex-wrap gap-2">
        <Skeleton className="h-8 w-28" />
        <Skeleton className="h-8 w-28" />
        <Skeleton className="h-8 w-20" />
      </div>
    </div>
  );
}

type AddressFormSkeletonProps = {
  className?: string;
};

function AddressFormSkeleton({ className }: AddressFormSkeletonProps) {
  return (
    <div
      data-slot="address-form-skeleton"
      aria-busy="true"
      className={cn("space-y-4", className)}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {Array.from({ length: 10 }, (_, index) => (
          <Skeleton key={`address-form-skeleton-${index}`} className="h-10 w-full" />
        ))}
      </div>
      <Skeleton className="h-10 w-32" />
    </div>
  );
}

type AddressSkeletonProps = {
  className?: string;
};

function AddressSkeleton({ className }: AddressSkeletonProps) {
  return (
    <div
      data-slot="address-skeleton"
      aria-busy="true"
      aria-label={ADDRESS_BOOK_LABELS.loading}
      className={cn("space-y-4", className)}
    >
      <div className="flex justify-end">
        <Skeleton className="h-9 w-32" />
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {Array.from({ length: 2 }, (_, index) => (
          <AddressCardSkeleton key={`address-skeleton-card-${index}`} />
        ))}
      </div>
    </div>
  );
}

export { AddressCardSkeleton, AddressFormSkeleton, AddressSkeleton };
