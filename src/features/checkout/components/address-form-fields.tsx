"use client";

import { useFormContext } from "react-hook-form";

import { CheckoutFormField } from "@/features/checkout/components/checkout-form-field";
import type { CheckoutFormValues } from "@/features/checkout/schemas";
import { cn } from "@/lib/utils";

type AddressFieldPrefix = "shippingAddress" | "billingAddress";

type AddressFormFieldsProps = {
  prefix: AddressFieldPrefix;
  autoCompletePrefix?: string;
  className?: string;
  disabled?: boolean;
  ariaLabel: string;
};

function AddressFormFields({
  prefix,
  autoCompletePrefix = "",
  className,
  disabled = false,
  ariaLabel,
}: AddressFormFieldsProps) {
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
        label="State / Province"
        autoComplete={ac("address-level1")}
        disabled={disabled}
        error={fieldErrors?.state?.message}
        {...register(`${prefix}.state`)}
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
        label="Address line 1"
        required
        autoComplete={ac("address-line1")}
        disabled={disabled}
        containerClassName="sm:col-span-2"
        error={fieldErrors?.addressLine1?.message}
        {...register(`${prefix}.addressLine1`)}
      />
      <CheckoutFormField
        label="Address line 2"
        autoComplete={ac("address-line2")}
        disabled={disabled}
        containerClassName="sm:col-span-2"
        error={fieldErrors?.addressLine2?.message}
        {...register(`${prefix}.addressLine2`)}
      />
    </fieldset>
  );
}

export { AddressFormFields };
