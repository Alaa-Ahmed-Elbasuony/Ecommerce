"use client";

import { RadioGroup, RadioItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { useUpdateProductSearchParams } from "@/features/products/search/hooks/use-product-search-params";
import type { FilterOption } from "@/features/products/types/product-search.types";

type RatingFilterProps = {
  options: FilterOption[];
};

function RatingFilter({ options }: RatingFilterProps) {
  const { params, updateParams } = useUpdateProductSearchParams();
  const currentValue = params.rating ? String(params.rating) : "";

  return (
    <fieldset className="space-y-3">
      <legend className="text-sm font-medium">Rating</legend>
      <RadioGroup
        value={currentValue}
        onValueChange={(value) =>
          updateParams(
            { rating: value ? Number(value) : undefined },
            { resetPage: true },
          )
        }
        aria-label="Filter by rating"
      >
        <div className="flex items-center gap-2">
          <RadioItem id="rating-all" value="" />
          <Label htmlFor="rating-all" className="text-sm font-normal">
            All ratings
          </Label>
        </div>
        {options.map((option) => {
          const inputId = `rating-${option.value}`;

          return (
            <div key={option.value} className="flex items-center gap-2">
              <RadioItem id={inputId} value={option.value} />
              <Label htmlFor={inputId} className="text-sm font-normal">
                {option.label}
                <span className="text-muted-foreground ml-1">({option.count})</span>
              </Label>
            </div>
          );
        })}
      </RadioGroup>
    </fieldset>
  );
}

export { RatingFilter };
