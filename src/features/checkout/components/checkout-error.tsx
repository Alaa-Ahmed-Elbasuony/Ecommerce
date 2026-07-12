"use client";

import { Button } from "@/components/ui/button";
import { ErrorState } from "@/components/ui/error-state";
import { CHECKOUT_LABELS } from "@/features/checkout/constants";
import { getCheckoutErrorMessage } from "@/features/checkout/utils";

type CheckoutErrorProps = {
  error: unknown;
  onRetry?: () => void;
};

function CheckoutError({ error, onRetry }: CheckoutErrorProps) {
  return (
    <ErrorState
      title={CHECKOUT_LABELS.errorTitle}
      description={getCheckoutErrorMessage(error)}
      action={
        onRetry ? (
          <Button type="button" variant="outline" onClick={onRetry}>
            {CHECKOUT_LABELS.retry}
          </Button>
        ) : null
      }
    />
  );
}

export { CheckoutError };
