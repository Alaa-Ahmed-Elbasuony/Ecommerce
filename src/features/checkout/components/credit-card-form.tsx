"use client";

import { useFormContext, useWatch } from "react-hook-form";

import { CheckoutFormField } from "@/features/checkout/components/checkout-form-field";
import { CHECKOUT_LABELS } from "@/features/checkout/constants";
import type { CheckoutFormValues } from "@/features/checkout/schemas";
import {
  CARD_BRAND_LABELS,
  detectCardBrand,
  formatCardNumber,
  formatCvv,
  formatExpiry,
} from "@/features/checkout/utils/card-formatting";
import { cn } from "@/lib/utils";

type CreditCardFormProps = {
  className?: string;
  disabled?: boolean;
};

function CreditCardForm({ className, disabled = false }: CreditCardFormProps) {
  const {
    register,
    setValue,
    control,
    formState: { errors },
  } = useFormContext<CheckoutFormValues>();

  const cardNumber = useWatch({ control, name: "paymentDetails.cardNumber" });
  const cardBrand = detectCardBrand(cardNumber ?? "");
  const fieldErrors = errors.paymentDetails;

  return (
    <fieldset
      data-slot="credit-card-form"
      disabled={disabled}
      className={cn("grid gap-4 sm:grid-cols-2", className)}
      aria-label={CHECKOUT_LABELS.cardDetailsTitle}
    >
      <legend className="sr-only">{CHECKOUT_LABELS.cardDetailsTitle}</legend>

      {cardBrand !== "unknown" ? (
        <p
          className="text-muted-foreground sm:col-span-2 text-xs"
          aria-live="polite"
        >
          {CHECKOUT_LABELS.cardBrandLabel}:{" "}
          <span className="text-foreground font-medium">
            {CARD_BRAND_LABELS[cardBrand]}
          </span>
        </p>
      ) : null}

      <CheckoutFormField
        label="Cardholder name"
        required
        autoComplete="cc-name"
        disabled={disabled}
        containerClassName="sm:col-span-2"
        error={fieldErrors?.cardholderName?.message}
        {...register("paymentDetails.cardholderName")}
      />
      <CheckoutFormField
        label="Card number"
        required
        inputMode="numeric"
        autoComplete="cc-number"
        disabled={disabled}
        containerClassName="sm:col-span-2"
        error={fieldErrors?.cardNumber?.message}
        {...register("paymentDetails.cardNumber", {
          onChange: (event) => {
            setValue(
              "paymentDetails.cardNumber",
              formatCardNumber(event.target.value),
              { shouldValidate: true, shouldDirty: true },
            );
          },
        })}
      />
      <CheckoutFormField
        label="Expiration"
        required
        placeholder="MM/YY"
        inputMode="numeric"
        autoComplete="cc-exp"
        disabled={disabled}
        error={fieldErrors?.expiry?.message}
        {...register("paymentDetails.expiry", {
          onChange: (event) => {
            setValue(
              "paymentDetails.expiry",
              formatExpiry(event.target.value),
              { shouldValidate: true, shouldDirty: true },
            );
          },
        })}
      />
      <CheckoutFormField
        label="CVV"
        required
        inputMode="numeric"
        autoComplete="cc-csc"
        disabled={disabled}
        error={fieldErrors?.cvv?.message}
        {...register("paymentDetails.cvv", {
          onChange: (event) => {
            setValue("paymentDetails.cvv", formatCvv(event.target.value), {
              shouldValidate: true,
              shouldDirty: true,
            });
          },
        })}
      />
    </fieldset>
  );
}

export { CreditCardForm };
