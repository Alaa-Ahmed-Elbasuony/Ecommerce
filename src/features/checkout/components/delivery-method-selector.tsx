"use client";

import { useFormContext } from "react-hook-form";

import { RadioGroup, RadioItem } from "@/components/ui/radio-group";
import {
  CHECKOUT_LABELS,
  DELIVERY_METHODS,
} from "@/features/checkout/constants";
import type { CheckoutFormValues } from "@/features/checkout/schemas";
import { formatPrice } from "@/features/products/utils/format-price";
import { cn } from "@/lib/utils";

type DeliveryMethodSelectorProps = {
  className?: string;
  disabled?: boolean;
};

function DeliveryMethodSelector({
  className,
  disabled = false,
}: DeliveryMethodSelectorProps) {
  const {
    watch,
    setValue,
    formState: { errors },
  } = useFormContext<CheckoutFormValues>();
  const selectedId = watch("deliveryMethodId");

  return (
    <fieldset
      data-slot="delivery-method-selector"
      disabled={disabled}
      className={cn("space-y-3", className)}
      aria-label={CHECKOUT_LABELS.deliveryTitle}
    >
      <legend className="text-sm font-medium">{CHECKOUT_LABELS.deliveryTitle}</legend>
      <RadioGroup
        value={selectedId}
        onValueChange={(value) =>
          setValue("deliveryMethodId", value, {
            shouldDirty: true,
            shouldValidate: true,
          })
        }
        className="space-y-3"
      >
        {DELIVERY_METHODS.map((method) => (
          <label
            key={method.id}
            htmlFor={`delivery-${method.id}`}
            className={cn(
              "border-border/60 hover:border-foreground/25 flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition-all duration-200",
              selectedId === method.id &&
                "border-foreground/40 bg-foreground/5 shadow-sm",
            )}
          >
            <RadioItem
              id={`delivery-${method.id}`}
              value={method.id}
              disabled={disabled}
            />
            <div className="space-y-1">
              <p className="text-sm font-medium">{method.label}</p>
              <p className="text-muted-foreground text-xs">
                {method.description}
              </p>
              <p className="text-sm font-semibold">
                {formatPrice(method.amount, "USD")}
              </p>
            </div>
          </label>
        ))}
      </RadioGroup>
      {errors.deliveryMethodId?.message ? (
        <p className="text-destructive text-sm" role="alert">
          {errors.deliveryMethodId.message}
        </p>
      ) : null}
    </fieldset>
  );
}

export { DeliveryMethodSelector };
