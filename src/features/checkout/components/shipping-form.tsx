"use client";

import { useFormContext, useWatch } from "react-hook-form";

import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { AddressFormFields } from "@/features/checkout/components/address-form-fields";
import { BillingAddressFormFields } from "@/features/checkout/components/billing-address-form-fields";
import { DeliveryMethodSelector } from "@/features/checkout/components/delivery-method-selector";
import { CHECKOUT_LABELS } from "@/features/checkout/constants";
import type { CheckoutFormValues } from "@/features/checkout/schemas";
import { cn } from "@/lib/utils";

type ShippingFormProps = {
  className?: string;
  disabled?: boolean;
};

function ShippingForm({ className, disabled = false }: ShippingFormProps) {
  const { setValue, control } = useFormContext<CheckoutFormValues>();
  const sameAsShipping = useWatch({
    control,
    name: "sameAsShipping",
  });

  return (
    <div
      data-slot="shipping-form"
      className={cn("space-y-8", className)}
      aria-label={CHECKOUT_LABELS.shippingTitle}
    >
      <header className="space-y-1">
        <h2 className="text-xl font-semibold tracking-tight">
          {CHECKOUT_LABELS.shippingTitle}
        </h2>
        <p className="text-muted-foreground text-sm">
          {CHECKOUT_LABELS.shippingStepDescription}
        </p>
      </header>

      <AddressFormFields
        prefix="shippingAddress"
        autoCompletePrefix="shipping"
        ariaLabel={CHECKOUT_LABELS.shippingTitle}
        disabled={disabled}
        autoFocusFirst
      />

      <DeliveryMethodSelector disabled={disabled} />

      <Separator className="bg-border/60" />

      <section
        className="space-y-4"
        aria-label={CHECKOUT_LABELS.billingTitle}
      >
        <h3 className="text-base font-medium">{CHECKOUT_LABELS.billingTitle}</h3>

        <div className="flex items-start gap-3">
          <Checkbox
            id="same-as-shipping"
            checked={sameAsShipping}
            disabled={disabled}
            className="mt-0.5"
            onCheckedChange={(checked) =>
              setValue("sameAsShipping", checked === true, {
                shouldDirty: true,
                shouldValidate: true,
              })
            }
          />
          <Label
            htmlFor="same-as-shipping"
            className="cursor-pointer text-sm leading-snug font-normal"
          >
            {CHECKOUT_LABELS.sameAsShipping}
          </Label>
        </div>

        <div
          className={cn(
            "grid transition-all duration-200",
            !sameAsShipping
              ? "grid-rows-[1fr] opacity-100"
              : "grid-rows-[0fr] opacity-0",
          )}
          aria-hidden={sameAsShipping}
        >
          <div className="overflow-hidden">
            {!sameAsShipping ? (
              <BillingAddressFormFields disabled={disabled} />
            ) : null}
          </div>
        </div>
      </section>
    </div>
  );
}

export { ShippingForm };
