"use client";

import { Button } from "@/components/ui/button";
import { ErrorState } from "@/components/ui/error-state";
import { WISHLIST_LABELS } from "@/features/wishlist/constants";
import { getWishlistErrorMessage } from "@/features/wishlist/utils";

type WishlistErrorProps = {
  error: unknown;
  onRetry?: () => void;
};

function WishlistError({ error, onRetry }: WishlistErrorProps) {
  return (
    <ErrorState
      title={WISHLIST_LABELS.errorTitle}
      description={getWishlistErrorMessage(error)}
      action={
        onRetry ? (
          <Button type="button" variant="outline" onClick={onRetry}>
            {WISHLIST_LABELS.retry}
          </Button>
        ) : null
      }
    />
  );
}

export { WishlistError };
