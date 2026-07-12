"use client";

import { useFormContext } from "react-hook-form";

import { RadioGroup, RadioItem } from "@/components/ui/radio-group";
import {
  CHECKOUT_LABELS,
  PAYMENT_METHODS,
} from "@/features/checkout/constants";
import type { CheckoutFormValues } from "@/features/checkout/schemas";
import { cn } from "@/lib/utils";

type PaymentMethodsProps = {
  className?: string;
  disabled?: boolean;
};

function PaymentMethods({ className, disabled = false }: PaymentMethodsProps) {
  const {
    watch,
    setValue,
    formState: { errors },
  } = useFormContext<CheckoutFormValues>();
  const selectedId = watch("paymentMethodId");

  return (
    <fieldset
      data-slot="payment-methods"
      disabled={disabled}
      className={cn("space-y-3", className)}
      aria-label={CHECKOUT_LABELS.paymentTitle}
    >
      <legend className="text-sm font-medium">{CHECKOUT_LABELS.paymentTitle}</legend>
      <RadioGroup
        value={selectedId}
        onValueChange={(value) =>
          setValue("paymentMethodId", value, {
            shouldDirty: true,
            shouldValidate: true,
          })
        }
        className="space-y-3"
      >
        {PAYMENT_METHODS.map((method) => (
          <label
            key={method.id}
            htmlFor={`payment-${method.id}`}
            className={cn(
              "border-border/60 hover:border-foreground/25 flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition-all duration-200",
              selectedId === method.id &&
                "border-foreground/40 bg-foreground/5 shadow-sm",
            )}
          >
            <RadioItem
              id={`payment-${method.id}`}
              value={method.id}
              disabled={disabled}
            />
            <div className="space-y-1">
              <p className="text-sm font-medium">{method.label}</p>
              <p className="text-muted-foreground text-xs">
                {method.description}
              </p>
            </div>
          </label>
        ))}
      </RadioGroup>
      {errors.paymentMethodId?.message ? (
        <p className="text-destructive text-sm" role="alert">
          {errors.paymentMethodId.message}
        </p>
      ) : null}
    </fieldset>
  );
}

export { PaymentMethods };
