"use client";

import { Minus, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { CART_LABELS, CART_QUANTITY_RULES } from "@/features/cart/constants";
import { cn } from "@/lib/utils";

type QuantitySelectorProps = {
  value: number;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  onChange: (quantity: number) => void;
  className?: string;
  itemLabel?: string;
};

function QuantitySelector({
  value,
  min = CART_QUANTITY_RULES.min,
  max = CART_QUANTITY_RULES.max,
  step = CART_QUANTITY_RULES.step,
  disabled = false,
  onChange,
  className,
  itemLabel,
}: QuantitySelectorProps) {
  const canDecrease = value - step >= min;
  const canIncrease = value + step <= max;

  return (
    <div
      data-slot="quantity-selector"
      className={cn("flex items-center gap-2", className)}
      role="group"
      aria-label={itemLabel ?? CART_LABELS.quantityLabel}
    >
      <Button
        type="button"
        variant="outline"
        size="icon-sm"
        disabled={disabled || !canDecrease}
        aria-label={CART_LABELS.decreaseQuantity}
        onClick={() => onChange(value - step)}
      >
        <Minus aria-hidden />
      </Button>
      <span
        className="min-w-8 text-center text-sm font-medium"
        aria-live="polite"
        aria-atomic="true"
      >
        {value}
      </span>
      <Button
        type="button"
        variant="outline"
        size="icon-sm"
        disabled={disabled || !canIncrease}
        aria-label={CART_LABELS.increaseQuantity}
        onClick={() => onChange(value + step)}
      >
        <Plus aria-hidden />
      </Button>
    </div>
  );
}

export { QuantitySelector };
