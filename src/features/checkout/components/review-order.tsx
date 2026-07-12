"use client";

import { useFormContext, useWatch } from "react-hook-form";

import { AddressCard } from "@/features/checkout/components/address-card";
import {
  CHECKOUT_LABELS,
  PAYMENT_METHODS,
} from "@/features/checkout/constants";
import type { CheckoutFormValues } from "@/features/checkout/schemas";
import {
  normalizeCheckoutInput,
  resolveCheckoutFormValues,
} from "@/features/checkout/utils";
import { cn } from "@/lib/utils";

type ReviewOrderProps = {
  className?: string;
  compact?: boolean;
};

function ReviewOrder({ className, compact = false }: ReviewOrderProps) {
  const { control } = useFormContext<CheckoutFormValues>();
  const values = useWatch({ control });
  const normalized = normalizeCheckoutInput(resolveCheckoutFormValues(values));

  const paymentMethod = PAYMENT_METHODS.find(
    (method) => method.id === normalized.paymentMethodId,
  );

  return (
    <section
      data-slot="review-order"
      className={cn("space-y-3", className)}
      aria-label={CHECKOUT_LABELS.reviewTitle}
    >
      {!compact ? (
        <h2 className="text-lg font-semibold">{CHECKOUT_LABELS.reviewTitle}</h2>
      ) : null}

      <div className={cn("grid gap-3", compact ? "sm:grid-cols-2" : "space-y-3")}>
        <AddressCard
          title={CHECKOUT_LABELS.shippingTitle}
          address={normalized.shippingAddress}
          className="rounded-xl"
        />
        {!normalized.sameAsShipping ? (
          <AddressCard
            title={CHECKOUT_LABELS.billingTitle}
            address={normalized.billingAddress}
            className="rounded-xl"
          />
        ) : null}
      </div>

      <div className="border-border/60 bg-card rounded-xl border p-4 text-sm">
        <h3 className="mb-1 font-semibold">{CHECKOUT_LABELS.paymentTitle}</h3>
        <p>{paymentMethod?.label ?? normalized.paymentMethodId}</p>
        {normalized.paymentMethodId === "card" ? (
          <p className="text-muted-foreground mt-1 text-xs">
            Card ending in{" "}
            {normalized.paymentDetails.cardNumber.replace(/\D/g, "").slice(-4) ||
              "****"}
          </p>
        ) : null}
      </div>
    </section>
  );
}

export { ReviewOrder };
