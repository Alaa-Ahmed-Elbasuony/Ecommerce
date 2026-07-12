"use client";

import { useState } from "react";
import { useFormContext } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { CheckoutFormField } from "@/features/checkout/components/checkout-form-field";
import { CHECKOUT_LABELS } from "@/features/checkout/constants";
import type { CheckoutFormValues } from "@/features/checkout/schemas";
import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";

type AddressFieldPrefix = "shippingAddress" | "billingAddress";

type AddressFormFieldsProps = {
  prefix: AddressFieldPrefix;
  autoCompletePrefix?: string;
  className?: string;
  disabled?: boolean;
  ariaLabel: string;
  autoFocusFirst?: boolean;
  showOptionalToggle?: boolean;
};

function AddressFormFields({
  prefix,
  autoCompletePrefix = "",
  className,
  disabled = false,
  ariaLabel,
  autoFocusFirst = false,
  showOptionalToggle = true,
}: AddressFormFieldsProps) {
  const [showOptionalFields, setShowOptionalFields] = useState(false);
  const {
    register,
    formState: { errors },
  } = useFormContext<CheckoutFormValues>();

  const fieldErrors =
    prefix === "shippingAddress"
      ? errors.shippingAddress
      : errors.billingAddress;

  const ac = (value: string) =>
    autoCompletePrefix ? `${autoCompletePrefix} ${value}` : value;

  const hasOptionalErrors = Boolean(
    fieldErrors?.state?.message || fieldErrors?.addressLine2?.message,
  );

  return (
    <fieldset
      disabled={disabled}
      className={cn("grid gap-4 sm:grid-cols-2", className)}
      aria-label={ariaLabel}
    >
      <CheckoutFormField
        label="First name"
        required
        autoComplete={ac("given-name")}
        autoFocus={autoFocusFirst}
        disabled={disabled}
        error={fieldErrors?.firstName?.message}
        {...register(`${prefix}.firstName`)}
      />
      <CheckoutFormField
        label="Last name"
        required
        autoComplete={ac("family-name")}
        disabled={disabled}
        error={fieldErrors?.lastName?.message}
        {...register(`${prefix}.lastName`)}
      />
      <CheckoutFormField
        label="Email"
        required
        type="email"
        autoComplete={ac("email")}
        disabled={disabled}
        containerClassName="sm:col-span-2"
        error={fieldErrors?.email?.message}
        {...register(`${prefix}.email`)}
      />
      <CheckoutFormField
        label="Phone"
        required
        type="tel"
        autoComplete={ac("tel")}
        disabled={disabled}
        containerClassName="sm:col-span-2"
        error={fieldErrors?.phone?.message}
        {...register(`${prefix}.phone`)}
      />
      <CheckoutFormField
        label="Country"
        required
        autoComplete={ac("country-name")}
        disabled={disabled}
        containerClassName="sm:col-span-2"
        error={fieldErrors?.country?.message}
        {...register(`${prefix}.country`)}
      />
      <CheckoutFormField
        label="City"
        required
        autoComplete={ac("address-level2")}
        disabled={disabled}
        error={fieldErrors?.city?.message}
        {...register(`${prefix}.city`)}
      />
      <CheckoutFormField
        label="ZIP code"
        required
        autoComplete={ac("postal-code")}
        disabled={disabled}
        error={fieldErrors?.postalCode?.message}
        {...register(`${prefix}.postalCode`)}
      />
      <CheckoutFormField
        label="Address"
        required
        autoComplete={ac("address-line1")}
        disabled={disabled}
        containerClassName="sm:col-span-2"
        error={fieldErrors?.addressLine1?.message}
        {...register(`${prefix}.addressLine1`)}
      />

      {showOptionalToggle ? (
        <div className="sm:col-span-2">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="text-muted-foreground hover:text-foreground -ml-2 h-9 gap-1.5 px-2 text-xs"
            onClick={() => setShowOptionalFields((value) => !value)}
            aria-expanded={showOptionalFields || hasOptionalErrors}
          >
            <ChevronDown
              className={cn(
                "size-3.5 transition-transform duration-200",
                (showOptionalFields || hasOptionalErrors) && "rotate-180",
              )}
              aria-hidden="true"
            />
            {showOptionalFields || hasOptionalErrors
              ? CHECKOUT_LABELS.hideOptionalFields
              : CHECKOUT_LABELS.addMoreDetails}
          </Button>
        </div>
      ) : null}

      {(showOptionalFields || hasOptionalErrors || !showOptionalToggle) && (
        <>
          <CheckoutFormField
            label="State / Province"
            autoComplete={ac("address-level1")}
            disabled={disabled}
            error={fieldErrors?.state?.message}
            {...register(`${prefix}.state`)}
          />
          <CheckoutFormField
            label="Apartment, suite, etc."
            autoComplete={ac("address-line2")}
            disabled={disabled}
            containerClassName="sm:col-span-2"
            error={fieldErrors?.addressLine2?.message}
            {...register(`${prefix}.addressLine2`)}
          />
        </>
      )}
    </fieldset>
  );
}

export { AddressFormFields };
