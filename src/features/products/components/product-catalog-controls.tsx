"use client";

import { Suspense } from "react";

import {
  ActiveFilters,
  MobileFilterDrawer,
  PageSizeSelect,
  SortSelect,
} from "@/features/products/filters/components";
import { SearchBar } from "@/features/products/search/components/search-bar";
import { SearchSkeleton } from "@/features/products/search/components/search-skeleton";
import type { AvailableProductFilters } from "@/features/products/types/product-search.types";
import { cn } from "@/lib/utils";

type ProductCatalogControlsProps = {
  availableFilters: AvailableProductFilters;
  className?: string;
};

function ProductCatalogControls({
  availableFilters,
  className,
}: ProductCatalogControlsProps) {
  return (
    <div className={cn("flex flex-col gap-6", className)}>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <Suspense fallback={<SearchSkeleton />}>
          <SearchBar className="flex-1" />
        </Suspense>
        <div className="flex flex-wrap items-center gap-3">
          <MobileFilterDrawer availableFilters={availableFilters} />
          <PageSizeSelect />
          <SortSelect />
        </div>
      </div>

      <ActiveFilters availableFilters={availableFilters} />
    </div>
  );
}

export { ProductCatalogControls };
