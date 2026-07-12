"use client";

import { AddressFormFields } from "@/features/checkout/components/address-form-fields";
import { CHECKOUT_LABELS } from "@/features/checkout/constants";
import { cn } from "@/lib/utils";

type ShippingAddressFormProps = {
  className?: string;
  disabled?: boolean;
};

function ShippingAddressForm({
  className,
  disabled = false,
}: ShippingAddressFormProps) {
  return (
    <AddressFormFields
      prefix="shippingAddress"
      ariaLabel={CHECKOUT_LABELS.shippingTitle}
      disabled={disabled}
      className={cn(className)}
    />
  );
}

export { ShippingAddressForm };
