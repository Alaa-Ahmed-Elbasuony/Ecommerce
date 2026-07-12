"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Package } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import {
  CHECKOUT_LABELS,
} from "@/features/checkout/constants";
import { useCheckoutStore } from "@/features/checkout/store/checkout-store";
import { ORDERS_ROUTES } from "@/features/orders/constants";
import { PRODUCT_ROUTES } from "@/features/products/constants";
import { cn } from "@/lib/utils";

function OrderSuccessContent() {
  const searchParams = useSearchParams();
  const orderIdFromQuery = searchParams.get("orderId");
  const lastOrderResult = useCheckoutStore((state) => state.lastOrderResult);

  const orderId = orderIdFromQuery ?? lastOrderResult?.orderId;
  const estimatedDelivery = lastOrderResult?.estimatedDelivery;

  if (!orderId) {
    return (
      <section
        data-slot="order-success-empty"
        className="border-border bg-card flex flex-col items-center justify-center gap-4 rounded-xl border px-6 py-16 text-center shadow-sm"
      >
        <Package className="text-muted-foreground size-8" aria-hidden="true" />
        <div className="space-y-2">
          <h2 className="text-lg font-semibold">Order not found</h2>
          <p className="text-muted-foreground max-w-md text-sm">
            We could not find your order details. Please check your order
            history.
          </p>
        </div>
        <Link
          href={ORDERS_ROUTES.list}
          className={cn(buttonVariants({ variant: "default" }))}
        >
          {CHECKOUT_LABELS.viewOrders}
        </Link>
      </section>
    );
  }

  return (
    <section
      data-slot="order-success"
      className="border-border/60 bg-card flex flex-col items-center justify-center gap-6 rounded-2xl border px-6 py-16 text-center shadow-md"
      aria-labelledby="order-success-title"
    >
      <CheckCircle2
        className="text-success size-14 animate-in zoom-in-50 fade-in duration-500"
        aria-hidden="true"
      />

      <div className="space-y-2">
        <h1 id="order-success-title" className="text-2xl font-semibold">
          {CHECKOUT_LABELS.successTitle}
        </h1>
        <p className="text-muted-foreground max-w-md text-sm">
          {CHECKOUT_LABELS.successDescription}
        </p>
      </div>

      <dl className="border-border bg-muted/30 w-full max-w-sm space-y-3 rounded-xl border p-4 text-left text-sm">
        <div className="flex justify-between gap-4">
          <dt className="text-muted-foreground">{CHECKOUT_LABELS.orderNumber}</dt>
          <dd className="font-mono font-semibold">{orderId}</dd>
        </div>
        {estimatedDelivery ? (
          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">
              {CHECKOUT_LABELS.estimatedDelivery}
            </dt>
            <dd className="font-medium">{estimatedDelivery}</dd>
          </div>
        ) : null}
      </dl>

      <div className="flex flex-col gap-2 sm:flex-row">
        <Link
          href={PRODUCT_ROUTES.list}
          className={cn(buttonVariants({ variant: "default" }))}
        >
          {CHECKOUT_LABELS.continueShopping}
        </Link>
        <Link
          href={ORDERS_ROUTES.list}
          className={cn(buttonVariants({ variant: "outline" }))}
        >
          {CHECKOUT_LABELS.viewOrders}
        </Link>
      </div>
    </section>
  );
}

export { OrderSuccessContent };
