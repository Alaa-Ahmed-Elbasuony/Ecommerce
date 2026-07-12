"use client";

import { useCallback, useEffect, useId, useState } from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useDebouncedValue } from "@/features/products/search/hooks/use-debounced-value";
import { useUpdateProductSearchParams } from "@/features/products/search/hooks/use-product-search-params";
import type { PriceRangeFilter } from "@/features/products/types/product-search.types";

type PriceSliderProps = {
  priceRange: PriceRangeFilter;
};

function toInputValue(value: number | undefined): string {
  return value === undefined ? "" : String(value);
}

function parseOptionalPrice(value: string): number | undefined | null {
  const trimmed = value.trim();

  if (trimmed === "") {
    return undefined;
  }

  const parsed = Number(trimmed);

  if (Number.isNaN(parsed)) {
    return null;
  }

  return parsed;
}

function PriceSlider({ priceRange }: PriceSliderProps) {
  const minId = useId();
  const maxId = useId();
  const { params, updateParams } = useUpdateProductSearchParams();
  const [minValue, setMinValue] = useState(toInputValue(params.minPrice));
  const [maxValue, setMaxValue] = useState(toInputValue(params.maxPrice));
  const debouncedMin = useDebouncedValue(minValue, 400);
  const debouncedMax = useDebouncedValue(maxValue, 400);

  useEffect(() => {
    setMinValue(toInputValue(params.minPrice));
    setMaxValue(toInputValue(params.maxPrice));
  }, [params.minPrice, params.maxPrice]);

  const applyRange = useCallback(
    (min: string, max: string) => {
      const parsedMin = parseOptionalPrice(min);
      const parsedMax = parseOptionalPrice(max);

      if (parsedMin === null || parsedMax === null) {
        return;
      }

      if (
        parsedMin !== undefined &&
        parsedMax !== undefined &&
        parsedMin > parsedMax
      ) {
        return;
      }

      const nextMinPrice = parsedMin;
      const nextMaxPrice = parsedMax;

      if (
        nextMinPrice === params.minPrice &&
        nextMaxPrice === params.maxPrice
      ) {
        return;
      }

      updateParams(
        {
          minPrice: nextMinPrice,
          maxPrice: nextMaxPrice,
        },
        { resetPage: true },
      );
    },
    [params.maxPrice, params.minPrice, updateParams],
  );

  useEffect(() => {
    // Wait until debounce catches local input so a URL reset cannot be
    // overwritten by a stale pending price value.
    if (debouncedMin !== minValue || debouncedMax !== maxValue) {
      return;
    }

    applyRange(debouncedMin, debouncedMax);
  }, [applyRange, debouncedMax, debouncedMin, maxValue, minValue]);

  return (
    <fieldset className="space-y-3">
      <legend className="text-sm font-medium">Price range</legend>
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-2">
          <Label htmlFor={minId}>Min</Label>
          <Input
            id={minId}
            type="number"
            min={priceRange.min}
            max={priceRange.max}
            value={minValue}
            placeholder={String(priceRange.min)}
            onChange={(event) => setMinValue(event.target.value)}
            aria-label="Minimum price"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor={maxId}>Max</Label>
          <Input
            id={maxId}
            type="number"
            min={priceRange.min}
            max={priceRange.max}
            value={maxValue}
            placeholder={String(priceRange.max)}
            onChange={(event) => setMaxValue(event.target.value)}
            aria-label="Maximum price"
          />
        </div>
      </div>
    </fieldset>
  );
}

export { PriceSlider };
