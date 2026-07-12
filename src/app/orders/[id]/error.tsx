"use client";

import Link from "next/link";

import { Button, buttonVariants } from "@/components/ui/button";
import { ErrorState } from "@/components/ui/error-state";
import { ORDERS_LABELS, ORDERS_ROUTES } from "@/features/orders/constants";
import { getOrdersErrorMessage } from "@/features/orders/utils";
import { cn } from "@/lib/utils";

type OrderDetailErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function OrderDetailErrorPage({
  error,
  reset,
}: OrderDetailErrorPageProps) {
  return (
    <ErrorState
      title={ORDERS_LABELS.errorDetailTitle}
      description={getOrdersErrorMessage(error)}
      action={
        <div className="flex flex-wrap gap-3">
          <Button type="button" variant="outline" onClick={reset}>
            {ORDERS_LABELS.retry}
          </Button>
          <Link
            href={ORDERS_ROUTES.list}
            className={cn(buttonVariants({ variant: "ghost" }))}
          >
            {ORDERS_LABELS.backToOrders}
          </Link>
        </div>
      }
    />
  );
}
