"use client";

import dynamic from "next/dynamic";
import { useFormContext, useWatch } from "react-hook-form";

import { CreditCardForm } from "@/features/checkout/components/credit-card-form";
import { PaymentMethods } from "@/features/checkout/components/payment-methods";
import { CHECKOUT_LABELS } from "@/features/checkout/constants";
import type { CheckoutFormValues } from "@/features/checkout/schemas";
import { cn } from "@/lib/utils";

const ReviewOrder = dynamic(
  () =>
    import("@/features/checkout/components/review-order").then(
      (module) => module.ReviewOrder,
    ),
  {
    loading: () => (
      <div className="bg-muted/40 h-32 animate-pulse rounded-2xl" aria-hidden="true" />
    ),
    ssr: false,
  },
);

type PaymentFormProps = {
  className?: string;
  disabled?: boolean;
  showReview?: boolean;
};

function PaymentForm({
  className,
  disabled = false,
  showReview = true,
}: PaymentFormProps) {
  const { control } = useFormContext<CheckoutFormValues>();
  const paymentMethodId = useWatch({ control, name: "paymentMethodId" });

  return (
    <div
      data-slot="payment-form"
      className={cn("space-y-8", className)}
      aria-live="polite"
    >
      <header className="space-y-1">
        <h2 className="text-xl font-semibold tracking-tight">
          {CHECKOUT_LABELS.paymentTitle}
        </h2>
        <p className="text-muted-foreground text-sm">
          {CHECKOUT_LABELS.paymentStepDescription}
        </p>
      </header>

      <PaymentMethods disabled={disabled} />
      {paymentMethodId === "card" ? (
        <CreditCardForm disabled={disabled} />
      ) : null}

      {showReview ? (
        <section
          className="border-border/60 bg-card/40 space-y-4 rounded-2xl border p-5"
          aria-label={CHECKOUT_LABELS.reviewTitle}
        >
          <h3 className="text-base font-semibold">{CHECKOUT_LABELS.reviewTitle}</h3>
          <ReviewOrder compact />
        </section>
      ) : null}
    </div>
  );
}

export { PaymentForm };
