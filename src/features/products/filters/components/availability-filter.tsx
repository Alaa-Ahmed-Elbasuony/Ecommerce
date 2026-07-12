"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { PRODUCT_AVAILABILITY_FILTER_LABELS } from "@/features/products/constants";
import { useUpdateProductSearchParams } from "@/features/products/search/hooks/use-product-search-params";
import type {
  FilterOption,
  ProductAvailabilityFilter,
} from "@/features/products/types/product-search.types";

type AvailabilityFilterProps = {
  options: FilterOption[];
};

function AvailabilityFilter({ options }: AvailabilityFilterProps) {
  const { params, updateParams } = useUpdateProductSearchParams();

  return (
    <fieldset className="space-y-3">
      <legend className="text-sm font-medium">Availability</legend>
      <ul className="space-y-2">
        {options.map((option) => {
          const inputId = `availability-${option.value}`;
          const availability = option.value as ProductAvailabilityFilter;
          const isChecked = params.availability === availability;

          return (
            <li key={option.value}>
              <div className="flex items-center gap-2">
                <Checkbox
                  id={inputId}
                  checked={isChecked}
                  onCheckedChange={(checked) =>
                    updateParams(
                      { availability: checked ? availability : undefined },
                      { resetPage: true },
                    )
                  }
                />
                <Label htmlFor={inputId} className="flex-1 text-sm font-normal">
                  {PRODUCT_AVAILABILITY_FILTER_LABELS[availability] ?? option.label}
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

export { AvailabilityFilter };
