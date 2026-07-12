"use client";

import { Button } from "@/components/ui/button";
import { ErrorState } from "@/components/ui/error-state";
import { CART_LABELS } from "@/features/cart/constants";
import { getCartErrorMessage } from "@/features/cart/utils";

type CartErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function CartErrorPage({ error, reset }: CartErrorPageProps) {
  return (
    <ErrorState
      title={CART_LABELS.errorTitle}
      description={getCartErrorMessage(error)}
      action={
        <Button type="button" variant="outline" onClick={reset}>
          {CART_LABELS.retry}
        </Button>
      }
    />
  );
}
