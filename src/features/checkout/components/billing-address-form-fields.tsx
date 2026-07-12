"use client";

import { useFormContext } from "react-hook-form";

import { CheckoutFormField } from "@/features/checkout/components/checkout-form-field";
import type { CheckoutFormValues } from "@/features/checkout/schemas";
import { cn } from "@/lib/utils";

type BillingAddressFormFieldsProps = {
  className?: string;
  disabled?: boolean;
};

function BillingAddressFormFields({
  className,
  disabled = false,
}: BillingAddressFormFieldsProps) {
  const {
    register,
    formState: { errors },
  } = useFormContext<CheckoutFormValues>();

  const fieldErrors = errors.billingAddress;

  return (
    <fieldset
      disabled={disabled}
      className={cn("grid gap-4 sm:grid-cols-2", className)}
    >
      <CheckoutFormField
        label="First name"
        autoComplete="billing given-name"
        disabled={disabled}
        error={fieldErrors?.firstName?.message}
        {...register("billingAddress.firstName")}
      />
      <CheckoutFormField
        label="Last name"
        autoComplete="billing family-name"
        disabled={disabled}
        error={fieldErrors?.lastName?.message}
        {...register("billingAddress.lastName")}
      />
      <CheckoutFormField
        label="Email"
        type="email"
        autoComplete="billing email"
        disabled={disabled}
        containerClassName="sm:col-span-2"
        error={fieldErrors?.email?.message}
        {...register("billingAddress.email")}
      />
      <CheckoutFormField
        label="Phone"
        type="tel"
        autoComplete="billing tel"
        disabled={disabled}
        containerClassName="sm:col-span-2"
        error={fieldErrors?.phone?.message}
        {...register("billingAddress.phone")}
      />
      <CheckoutFormField
        label="Address line 1"
        autoComplete="billing address-line1"
        disabled={disabled}
        containerClassName="sm:col-span-2"
        error={fieldErrors?.addressLine1?.message}
        {...register("billingAddress.addressLine1")}
      />
      <CheckoutFormField
        label="Address line 2"
        autoComplete="billing address-line2"
        disabled={disabled}
        containerClassName="sm:col-span-2"
        error={fieldErrors?.addressLine2?.message}
        {...register("billingAddress.addressLine2")}
      />
      <CheckoutFormField
        label="City"
        autoComplete="billing address-level2"
        disabled={disabled}
        error={fieldErrors?.city?.message}
        {...register("billingAddress.city")}
      />
      <CheckoutFormField
        label="State / Region"
        autoComplete="billing address-level1"
        disabled={disabled}
        error={fieldErrors?.state?.message}
        {...register("billingAddress.state")}
      />
      <CheckoutFormField
        label="Postal code"
        autoComplete="billing postal-code"
        disabled={disabled}
        error={fieldErrors?.postalCode?.message}
        {...register("billingAddress.postalCode")}
      />
      <CheckoutFormField
        label="Country"
        autoComplete="billing country-name"
        disabled={disabled}
        error={fieldErrors?.country?.message}
        {...register("billingAddress.country")}
      />
    </fieldset>
  );
}

export { BillingAddressFormFields };
