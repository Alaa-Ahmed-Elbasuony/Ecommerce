"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  PRODUCT_DEFAULT_LIMIT,
  PRODUCT_PAGE_SIZE_OPTIONS,
} from "@/features/products/constants";
import { useUpdateProductSearchParams } from "@/features/products/search/hooks/use-product-search-params";
import { cn } from "@/lib/utils";

type PageSizeSelectProps = {
  className?: string;
};

function PageSizeSelect({ className }: PageSizeSelectProps) {
  const { params, updateParams } = useUpdateProductSearchParams();
  const currentValue = String(params.limit ?? PRODUCT_DEFAULT_LIMIT);

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <label
        htmlFor="product-page-size"
        className="text-sm font-medium whitespace-nowrap"
      >
        Show
      </label>
      <Select
        value={currentValue}
        onValueChange={(value) =>
          updateParams({ limit: Number(value) }, { resetPage: true })
        }
      >
        <SelectTrigger
          id="product-page-size"
          className="w-24"
          aria-label="Products per page"
        >
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {PRODUCT_PAGE_SIZE_OPTIONS.map((size) => (
            <SelectItem key={size} value={String(size)}>
              {size}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

export { PageSizeSelect };
