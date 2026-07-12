"use client";

import { Button } from "@/components/ui/button";
import { ErrorState } from "@/components/ui/error-state";
import { ORDERS_LABELS } from "@/features/orders/constants";
import { getOrdersErrorMessage } from "@/features/orders/utils";

type OrdersErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function OrdersErrorPage({
  error,
  reset,
}: OrdersErrorPageProps) {
  return (
    <ErrorState
      title={ORDERS_LABELS.errorTitle}
      description={getOrdersErrorMessage(error)}
      action={
        <Button type="button" variant="outline" onClick={reset}>
          {ORDERS_LABELS.retry}
        </Button>
      }
    />
  );
}
