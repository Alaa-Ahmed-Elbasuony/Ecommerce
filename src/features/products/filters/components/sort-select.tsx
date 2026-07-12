"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PRODUCT_SORT_LABELS, PRODUCT_SORT_OPTIONS } from "@/features/products/constants";
import { useUpdateProductSearchParams } from "@/features/products/search/hooks/use-product-search-params";
import type { ProductSortOption } from "@/features/products/types/product-search.types";
import { cn } from "@/lib/utils";

type SortSelectProps = {
  className?: string;
};

function SortSelect({ className }: SortSelectProps) {
  const { params, updateParams } = useUpdateProductSearchParams();
  const currentValue = params.sort ?? "newest";

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <label htmlFor="product-sort" className="text-sm font-medium whitespace-nowrap">
        Sort by
      </label>
      <Select
        value={currentValue}
        onValueChange={(value) =>
          updateParams(
            { sort: value as ProductSortOption },
            { resetPage: true },
          )
        }
      >
        <SelectTrigger id="product-sort" className="w-48" aria-label="Sort products">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {PRODUCT_SORT_OPTIONS.map((option) => (
            <SelectItem key={option} value={option}>
              {PRODUCT_SORT_LABELS[option]}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

export { SortSelect };
