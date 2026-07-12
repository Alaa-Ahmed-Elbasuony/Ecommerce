"use client";

import { useFormContext, useWatch } from "react-hook-form";

import { AddressCard } from "@/features/checkout/components/address-card";
import {
  CHECKOUT_LABELS,
  DELIVERY_METHODS,
  PAYMENT_METHODS,
} from "@/features/checkout/constants";
import type { CheckoutFormValues } from "@/features/checkout/schemas";
import { normalizeCheckoutInput, resolveCheckoutFormValues } from "@/features/checkout/utils";
import { cn } from "@/lib/utils";

type ReviewOrderProps = {
  className?: string;
};

function ReviewOrder({ className }: ReviewOrderProps) {
  const { control } = useFormContext<CheckoutFormValues>();
  const values = useWatch({ control });
  const normalized = normalizeCheckoutInput(resolveCheckoutFormValues(values));

  const deliveryMethod = DELIVERY_METHODS.find(
    (method) => method.id === normalized.deliveryMethodId,
  );
  const paymentMethod = PAYMENT_METHODS.find(
    (method) => method.id === normalized.paymentMethodId,
  );

  return (
    <section
      data-slot="review-order"
      className={cn("space-y-4", className)}
      aria-label={CHECKOUT_LABELS.reviewTitle}
    >
      <h2 className="text-lg font-semibold">{CHECKOUT_LABELS.reviewTitle}</h2>
      <AddressCard
        title={CHECKOUT_LABELS.shippingTitle}
        address={normalized.shippingAddress}
      />
      <AddressCard
        title={CHECKOUT_LABELS.billingTitle}
        address={normalized.billingAddress}
      />
      <div className="border-border bg-card space-y-2 rounded-xl border p-4 text-sm">
        <h3 className="font-semibold">{CHECKOUT_LABELS.deliveryTitle}</h3>
        <p>{deliveryMethod?.label ?? normalized.deliveryMethodId}</p>
      </div>
      <div className="border-border bg-card space-y-2 rounded-xl border p-4 text-sm">
        <h3 className="font-semibold">{CHECKOUT_LABELS.paymentTitle}</h3>
        <p>{paymentMethod?.label ?? normalized.paymentMethodId}</p>
      </div>
    </section>
  );
}

export { ReviewOrder };
