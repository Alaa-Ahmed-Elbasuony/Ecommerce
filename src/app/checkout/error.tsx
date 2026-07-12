"use client";

import { Button } from "@/components/ui/button";
import { ErrorState } from "@/components/ui/error-state";
import { CHECKOUT_LABELS } from "@/features/checkout/constants";
import { getCheckoutErrorMessage } from "@/features/checkout/utils";

type CheckoutErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function CheckoutErrorPage({
  error,
  reset,
}: CheckoutErrorPageProps) {
  return (
    <ErrorState
      title={CHECKOUT_LABELS.errorTitle}
      description={getCheckoutErrorMessage(error)}
      action={
        <Button type="button" variant="outline" onClick={reset}>
          {CHECKOUT_LABELS.retry}
        </Button>
      }
    />
  );
}
