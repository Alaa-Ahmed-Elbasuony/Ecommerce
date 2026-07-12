"use client";

import { Button } from "@/components/ui/button";
import { hasActiveFilters } from "@/features/products/filters/utils/active-filters";
import { useUpdateProductSearchParams } from "@/features/products/search/hooks/use-product-search-params";

type ResetFiltersButtonProps = {
  preserveQuery?: boolean;
  className?: string;
};

function ResetFiltersButton({
  preserveQuery = true,
  className,
}: ResetFiltersButtonProps) {
  const { params, updateParams, isPending } = useUpdateProductSearchParams();
  const canReset = hasActiveFilters(params);

  function handleReset() {
    if (!canReset) {
      return;
    }

    updateParams(
      {},
      {
        clearFilters: true,
        clearQuery: !preserveQuery,
        resetPage: true,
      },
    );
  }

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      className={className}
      disabled={!canReset || isPending}
      onClick={handleReset}
    >
      Reset filters
    </Button>
  );
}

export { ResetFiltersButton };
