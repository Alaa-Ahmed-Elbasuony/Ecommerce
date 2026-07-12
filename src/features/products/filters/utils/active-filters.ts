import {
  PRODUCT_AVAILABILITY_FILTER_LABELS,
  PRODUCT_SORT_LABELS,
} from "@/features/products/constants";
import type {
  AvailableProductFilters,
  ProductSearchParams,
} from "@/features/products/types/product-search.types";

export type ActiveFilterChip = {
  key: string;
  label: string;
  value: string;
};

function findLabel(
  options: Array<{ value: string; label: string }>,
  value: string,
): string {
  return options.find((option) => option.value === value)?.label ?? value;
}

export function getActiveFilterChips(
  params: ProductSearchParams,
  availableFilters: AvailableProductFilters,
): ActiveFilterChip[] {
  const chips: ActiveFilterChip[] = [];

  if (params.category) {
    chips.push({
      key: "category",
      label: "Category",
      value: findLabel(availableFilters.categories, params.category),
    });
  }

  if (params.brand) {
    chips.push({
      key: "brand",
      label: "Brand",
      value: findLabel(availableFilters.brands, params.brand),
    });
  }

  if (params.minPrice !== undefined || params.maxPrice !== undefined) {
    let value: string;

    if (params.minPrice !== undefined && params.maxPrice !== undefined) {
      value = `$${params.minPrice} – $${params.maxPrice}`;
    } else if (params.minPrice !== undefined) {
      value = `From $${params.minPrice}`;
    } else {
      value = `Up to $${params.maxPrice}`;
    }

    chips.push({
      key: "price",
      label: "Price",
      value,
    });
  }

  if (params.rating !== undefined) {
    chips.push({
      key: "rating",
      label: "Rating",
      value: findLabel(availableFilters.ratings, String(params.rating)),
    });
  }

  if (params.availability) {
    chips.push({
      key: "availability",
      label: "Availability",
      value: PRODUCT_AVAILABILITY_FILTER_LABELS[params.availability],
    });
  }

  if (params.sort) {
    chips.push({
      key: "sort",
      label: "Sort",
      value: PRODUCT_SORT_LABELS[params.sort],
    });
  }

  return chips;
}

export function hasActiveFilters(params: ProductSearchParams): boolean {
  return Boolean(
    params.category ||
      params.brand ||
      params.minPrice !== undefined ||
      params.maxPrice !== undefined ||
      params.rating !== undefined ||
      params.availability ||
      params.sort,
  );
}
