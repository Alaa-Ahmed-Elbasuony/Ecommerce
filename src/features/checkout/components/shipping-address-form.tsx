"use client";

import { useFormContext } from "react-hook-form";

import { CheckoutFormField } from "@/features/checkout/components/checkout-form-field";
import { CHECKOUT_LABELS } from "@/features/checkout/constants";
import type { CheckoutFormValues } from "@/features/checkout/schemas";
import { cn } from "@/lib/utils";

type ShippingAddressFormProps = {
  className?: string;
  disabled?: boolean;
};

function ShippingAddressForm({
  className,
  disabled = false,
}: ShippingAddressFormProps) {
  const {
    register,
    formState: { errors },
  } = useFormContext<CheckoutFormValues>();

  const fieldErrors = errors.shippingAddress;

  return (
    <fieldset
      data-slot="shipping-address-form"
      disabled={disabled}
      className={cn("grid gap-4 sm:grid-cols-2", className)}
      aria-label={CHECKOUT_LABELS.shippingTitle}
    >
      <legend className="sr-only">{CHECKOUT_LABELS.shippingTitle}</legend>
      <CheckoutFormField
        label="First name"
        autoComplete="given-name"
        disabled={disabled}
        error={fieldErrors?.firstName?.message}
        {...register("shippingAddress.firstName")}
      />
      <CheckoutFormField
        label="Last name"
        autoComplete="family-name"
        disabled={disabled}
        error={fieldErrors?.lastName?.message}
        {...register("shippingAddress.lastName")}
      />
      <CheckoutFormField
        label="Email"
        type="email"
        autoComplete="email"
        disabled={disabled}
        containerClassName="sm:col-span-2"
        error={fieldErrors?.email?.message}
        {...register("shippingAddress.email")}
      />
      <CheckoutFormField
        label="Phone"
        type="tel"
        autoComplete="tel"
        disabled={disabled}
        containerClassName="sm:col-span-2"
        error={fieldErrors?.phone?.message}
        {...register("shippingAddress.phone")}
      />
      <CheckoutFormField
        label="Address line 1"
        autoComplete="address-line1"
        disabled={disabled}
        containerClassName="sm:col-span-2"
        error={fieldErrors?.addressLine1?.message}
        {...register("shippingAddress.addressLine1")}
      />
      <CheckoutFormField
        label="Address line 2"
        autoComplete="address-line2"
        disabled={disabled}
        containerClassName="sm:col-span-2"
        error={fieldErrors?.addressLine2?.message}
        {...register("shippingAddress.addressLine2")}
      />
      <CheckoutFormField
        label="City"
        autoComplete="address-level2"
        disabled={disabled}
        error={fieldErrors?.city?.message}
        {...register("shippingAddress.city")}
      />
      <CheckoutFormField
        label="State / Region"
        autoComplete="address-level1"
        disabled={disabled}
        error={fieldErrors?.state?.message}
        {...register("shippingAddress.state")}
      />
      <CheckoutFormField
        label="Postal code"
        autoComplete="postal-code"
        disabled={disabled}
        error={fieldErrors?.postalCode?.message}
        {...register("shippingAddress.postalCode")}
      />
      <CheckoutFormField
        label="Country"
        autoComplete="country-name"
        disabled={disabled}
        error={fieldErrors?.country?.message}
        {...register("shippingAddress.country")}
      />
    </fieldset>
  );
}

export { ShippingAddressForm };
