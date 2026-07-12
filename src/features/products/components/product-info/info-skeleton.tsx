import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

type InfoSkeletonProps = {
  className?: string;
};

function InfoSkeleton({ className }: InfoSkeletonProps) {
  return (
    <div
      data-slot="info-skeleton"
      className={cn("flex flex-col gap-4", className)}
      aria-hidden
    >
      <Skeleton className="h-3 w-24" />
      <Skeleton className="h-8 w-3/4" />
      <Skeleton className="h-4 w-32" />
      <Skeleton className="h-7 w-40" />
      <Skeleton className="h-4 w-28" />
      <div className="space-y-2">
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
      </div>
      <Skeleton className="h-20 w-full" />
    </div>
  );
}

export { InfoSkeleton };
