"use client";

import { useFormContext, useWatch } from "react-hook-form";

import { CreditCardForm } from "@/features/checkout/components/credit-card-form";
import { PaymentMethods } from "@/features/checkout/components/payment-methods";
import type { CheckoutFormValues } from "@/features/checkout/schemas";
import { cn } from "@/lib/utils";

type PaymentFormProps = {
  className?: string;
  disabled?: boolean;
};

function PaymentForm({ className, disabled = false }: PaymentFormProps) {
  const { control } = useFormContext<CheckoutFormValues>();
  const paymentMethodId = useWatch({ control, name: "paymentMethodId" });

  return (
    <div
      data-slot="payment-form"
      className={cn("space-y-6", className)}
      aria-live="polite"
    >
      <PaymentMethods disabled={disabled} />
      {paymentMethodId === "card" ? (
        <CreditCardForm disabled={disabled} />
      ) : null}
    </div>
  );
}

export { PaymentForm };
