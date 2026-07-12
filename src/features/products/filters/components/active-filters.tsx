"use client";

import { FilterChip } from "@/features/products/filters/components/filter-chip";
import { ResetFiltersButton } from "@/features/products/filters/components/reset-filters-button";
import { getActiveFilterChips } from "@/features/products/filters/utils/active-filters";
import { useUpdateProductSearchParams } from "@/features/products/search/hooks/use-product-search-params";
import type { AvailableProductFilters } from "@/features/products/types/product-search.types";
import { cn } from "@/lib/utils";

type ActiveFiltersProps = {
  availableFilters: AvailableProductFilters;
  className?: string;
};

function ActiveFilters({ availableFilters, className }: ActiveFiltersProps) {
  const { params, updateParams } = useUpdateProductSearchParams();
  const chips = getActiveFilterChips(params, availableFilters);

  if (chips.length === 0) {
    return null;
  }

  return (
    <div
      data-slot="active-filters"
      className={cn("flex flex-wrap items-center gap-2", className)}
      aria-label="Active filters"
    >
      {chips.map((chip) => (
        <FilterChip
          key={chip.key}
          label={chip.label}
          value={chip.value}
          onRemove={() => {
            switch (chip.key) {
              case "category":
                updateParams({ category: undefined }, { resetPage: true });
                break;
              case "brand":
                updateParams({ brand: undefined }, { resetPage: true });
                break;
              case "price":
                updateParams(
                  { minPrice: undefined, maxPrice: undefined },
                  { resetPage: true },
                );
                break;
              case "rating":
                updateParams({ rating: undefined }, { resetPage: true });
                break;
              case "availability":
                updateParams({ availability: undefined }, { resetPage: true });
                break;
              case "sort":
                updateParams({ sort: undefined }, { resetPage: true });
                break;
              default:
                break;
            }
          }}
        />
      ))}
      <ResetFiltersButton />
    </div>
  );
}

export { ActiveFilters };
