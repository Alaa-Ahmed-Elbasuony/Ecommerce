import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

type WishlistButtonLoadingProps = {
  className?: string;
};

function WishlistButtonLoading({ className }: WishlistButtonLoadingProps) {
  return (
    <Skeleton
      data-slot="wishlist-button-loading"
      aria-hidden
      className={cn("size-8 rounded-full", className)}
    />
  );
}

export { WishlistButtonLoading };
