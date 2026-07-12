"use client";

import { AddressFormFields } from "@/features/checkout/components/address-form-fields";
import { cn } from "@/lib/utils";

type BillingAddressFormFieldsProps = {
  className?: string;
  disabled?: boolean;
};

function BillingAddressFormFields({
  className,
  disabled = false,
}: BillingAddressFormFieldsProps) {
  return (
    <AddressFormFields
      prefix="billingAddress"
      autoCompletePrefix="billing"
      ariaLabel="Billing address fields"
      disabled={disabled}
      className={cn(className)}
    />
  );
}

export { BillingAddressFormFields };
