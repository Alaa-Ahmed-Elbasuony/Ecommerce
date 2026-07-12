"use client";

import { useMemo, useState } from "react";

import { cn } from "@/lib/utils";
import type { ProductVariant } from "@/features/products/types";

type VariantSelectorProps = {
  variants: ProductVariant[];
  className?: string;
};

function VariantSelector({ variants, className }: VariantSelectorProps) {
  const initialSelections = useMemo(() => {
    return variants.reduce<Record<string, string>>((selections, variant) => {
      const firstAvailable =
        variant.options.find((option) => option.available) ??
        variant.options[0];

      if (firstAvailable) {
        selections[variant.id] = firstAvailable.id;
      }

      return selections;
    }, {});
  }, [variants]);

  const [selectedOptions, setSelectedOptions] =
    useState<Record<string, string>>(initialSelections);

  if (variants.length === 0) {
    return null;
  }

  return (
    <div
      data-slot="variant-selector"
      className={cn("space-y-4", className)}
      aria-label="Product variant options"
    >
      {variants.map((variant) => (
        <fieldset key={variant.id} className="space-y-2">
          <legend className="text-sm font-medium">{variant.label}</legend>
          <div className="flex flex-wrap gap-2">
            {variant.options.map((option) => {
              const isSelected = selectedOptions[variant.id] === option.id;
              const isColorVariant = variant.type === "color";

              return (
                <button
                  key={option.id}
                  type="button"
                  disabled={!option.available}
                  aria-pressed={isSelected}
                  aria-label={`${variant.label}: ${option.label}${!option.available ? " (unavailable)" : ""}`}
                  onClick={() =>
                    setSelectedOptions((current) => ({
                      ...current,
                      [variant.id]: option.id,
                    }))
                  }
                  className={cn(
                    "focus-visible:ring-ring rounded-md border px-3 py-2 text-sm transition-colors focus-visible:ring-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",
                    isSelected
                      ? "border-foreground bg-foreground text-background"
                      : "border-border hover:border-foreground/40",
                    isColorVariant && "flex items-center gap-2",
                  )}
                >
                  {isColorVariant ? (
                    <span
                      aria-hidden
                      className="size-4 rounded-full border"
                      style={{ backgroundColor: option.value }}
                    />
                  ) : null}
                  {option.label}
                </button>
              );
            })}
          </div>
        </fieldset>
      ))}
    </div>
  );
}

export { VariantSelector };
