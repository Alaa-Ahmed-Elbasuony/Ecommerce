"use client";

import { Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { WISHLIST_LABELS } from "@/features/wishlist/constants";
import { useRemoveFromWishlist } from "@/features/wishlist/hooks";
import { getWishlistErrorMessage } from "@/features/wishlist/utils";
import { cn } from "@/lib/utils";

type RemoveWishlistButtonProps = {
  productId: string;
  className?: string;
};

function RemoveWishlistButton({
  productId,
  className,
}: RemoveWishlistButtonProps) {
  const { mutate, isPending, error } = useRemoveFromWishlist(productId);

  return (
    <div className={cn("flex flex-col gap-1", className)}>
      <Button
        type="button"
        variant="outline"
        size="sm"
        aria-label={`${WISHLIST_LABELS.remove} for product ${productId}`}
        disabled={isPending}
        onClick={() => mutate(productId)}
      >
        <Trash2 aria-hidden className="size-4" />
        {WISHLIST_LABELS.remove}
      </Button>
      {error ? (
        <p className="text-destructive text-xs" role="alert">
          {getWishlistErrorMessage(error)}
        </p>
      ) : null}
    </div>
  );
}

export { RemoveWishlistButton };
