"use client";

import { Button } from "@/components/ui/button";
import { ErrorState } from "@/components/ui/error-state";
import { ORDERS_LABELS } from "@/features/orders/constants";
import { getOrdersErrorMessage } from "@/features/orders/utils";

type OrdersErrorProps = {
  error: unknown;
  onRetry?: () => void;
  title?: string;
};

function OrdersError({
  error,
  onRetry,
  title = ORDERS_LABELS.errorTitle,
}: OrdersErrorProps) {
  return (
    <ErrorState
      title={title}
      description={getOrdersErrorMessage(error)}
      action={
        onRetry ? (
          <Button type="button" variant="outline" onClick={onRetry}>
            {ORDERS_LABELS.retry}
          </Button>
        ) : undefined
      }
    />
  );
}

export { OrdersError };
