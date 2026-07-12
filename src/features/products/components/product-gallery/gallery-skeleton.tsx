import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

type GallerySkeletonProps = {
  className?: string;
};

function GallerySkeleton({ className }: GallerySkeletonProps) {
  return (
    <div
      data-slot="gallery-skeleton"
      className={cn("flex flex-col gap-4", className)}
      aria-hidden
    >
      <Skeleton className="aspect-square w-full rounded-xl" />
      <div className="grid grid-cols-4 gap-2 sm:grid-cols-5">
        {Array.from({ length: 4 }, (_, index) => (
          <Skeleton key={index} className="aspect-square rounded-lg" />
        ))}
      </div>
    </div>
  );
}

export { GallerySkeleton };
