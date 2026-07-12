import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

type SectionSkeletonProps = {
  className?: string;
  showAction?: boolean;
};

function SectionSkeleton({
  className,
  showAction = false,
}: SectionSkeletonProps) {
  return (
    <div
      data-slot="section-skeleton"
      aria-busy="true"
      aria-hidden
      className={cn("flex flex-col gap-4", className)}
    >
      <Skeleton className="h-4 w-24" />
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <Skeleton className="h-8 w-64" />
          <Skeleton className="h-4 w-full max-w-xl" />
        </div>
        {showAction ? <Skeleton className="h-9 w-28" /> : null}
      </div>
    </div>
  );
}

export { SectionSkeleton };
