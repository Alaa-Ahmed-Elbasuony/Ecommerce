"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { useUpdateProductSearchParams } from "@/features/products/search/hooks/use-product-search-params";
import type { FilterOption } from "@/features/products/types/product-search.types";

type BrandFilterProps = {
  options: FilterOption[];
};

function BrandFilter({ options }: BrandFilterProps) {
  const { params, updateParams } = useUpdateProductSearchParams();

  return (
    <fieldset className="space-y-3">
      <legend className="text-sm font-medium">Brand</legend>
      <ul className="space-y-2">
        {options.map((option) => {
          const inputId = `brand-${option.value}`;
          const isChecked = params.brand === option.value;

          return (
            <li key={option.value}>
              <div className="flex items-center gap-2">
                <Checkbox
                  id={inputId}
                  checked={isChecked}
                  onCheckedChange={(checked) =>
                    updateParams(
                      { brand: checked ? option.value : undefined },
                      { resetPage: true },
                    )
                  }
                />
                <Label htmlFor={inputId} className="flex-1 text-sm font-normal">
                  {option.label}
                  <span className="text-muted-foreground ml-1">({option.count})</span>
                </Label>
              </div>
            </li>
          );
        })}
      </ul>
    </fieldset>
  );
}

export { BrandFilter };
