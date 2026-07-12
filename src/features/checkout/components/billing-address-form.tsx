"use client";

import { useFormContext, useWatch } from "react-hook-form";

import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { BillingAddressFormFields } from "@/features/checkout/components/billing-address-form-fields";
import { CHECKOUT_LABELS } from "@/features/checkout/constants";
import type { CheckoutFormValues } from "@/features/checkout/schemas";
import { cn } from "@/lib/utils";

type BillingAddressFormProps = {
  className?: string;
  disabled?: boolean;
};

function BillingAddressForm({
  className,
  disabled = false,
}: BillingAddressFormProps) {
  const { setValue, control } = useFormContext<CheckoutFormValues>();
  const sameAsShipping = useWatch({
    control,
    name: "sameAsShipping",
  });

  return (
    <div
      data-slot="billing-address-form"
      className={cn("space-y-4", className)}
      aria-label={CHECKOUT_LABELS.billingTitle}
    >
      <div className="flex items-center gap-2">
        <Checkbox
          id="same-as-shipping"
          checked={sameAsShipping}
          disabled={disabled}
          onCheckedChange={(checked) =>
            setValue("sameAsShipping", checked === true, {
              shouldDirty: true,
              shouldValidate: true,
            })
          }
        />
        <Label htmlFor="same-as-shipping">{CHECKOUT_LABELS.sameAsShipping}</Label>
      </div>

      {!sameAsShipping ? (
        <BillingAddressFormFields disabled={disabled} />
      ) : null}
    </div>
  );
}

export { BillingAddressForm };
