"use client";

import { Button } from "@/components/ui/button";
import { ErrorState } from "@/components/ui/error-state";
import { CART_LABELS } from "@/features/cart/constants";
import { getCartErrorMessage } from "@/features/cart/utils";

type CartErrorProps = {
  error: unknown;
  onRetry?: () => void;
};

function CartError({ error, onRetry }: CartErrorProps) {
  return (
    <ErrorState
      title={CART_LABELS.errorTitle}
      description={getCartErrorMessage(error)}
      action={
        onRetry ? (
          <Button type="button" variant="outline" onClick={onRetry}>
            {CART_LABELS.retry}
          </Button>
        ) : null
      }
    />
  );
}

export { CartError };
