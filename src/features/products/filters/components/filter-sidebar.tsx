"use client";

import { Separator } from "@/components/ui/separator";
import { AvailabilityFilter } from "@/features/products/filters/components/availability-filter";
import { BrandFilter } from "@/features/products/filters/components/brand-filter";
import { CategoryFilter } from "@/features/products/filters/components/category-filter";
import { PriceSlider } from "@/features/products/filters/components/price-slider";
import { RatingFilter } from "@/features/products/filters/components/rating-filter";
import { ResetFiltersButton } from "@/features/products/filters/components/reset-filters-button";
import type { AvailableProductFilters } from "@/features/products/types/product-search.types";
import { cn } from "@/lib/utils";

type FilterSidebarProps = {
  availableFilters: AvailableProductFilters;
  className?: string;
  showHeader?: boolean;
};

function FilterSidebar({
  availableFilters,
  className,
  showHeader = true,
}: FilterSidebarProps) {
  return (
    <aside
      data-slot="filter-sidebar"
      aria-label="Product filters"
      className={cn("flex flex-col gap-6", className)}
    >
      {showHeader ? (
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold">Filters</h2>
          <ResetFiltersButton />
        </div>
      ) : null}

      <CategoryFilter options={availableFilters.categories} />
      <Separator />
      <BrandFilter options={availableFilters.brands} />
      <Separator />
      <PriceSlider priceRange={availableFilters.priceRange} />
      <Separator />
      <RatingFilter options={availableFilters.ratings} />
      <Separator />
      <AvailabilityFilter options={availableFilters.availabilities} />
    </aside>
  );
}

export { FilterSidebar };
