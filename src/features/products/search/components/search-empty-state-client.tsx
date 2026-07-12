"use client";

import { SearchEmptyState } from "@/features/products/search/components/search-empty-state";
import { useUpdateProductSearchParams } from "@/features/products/search/hooks/use-product-search-params";
import type { ProductSearchParams } from "@/features/products/types/product-search.types";

type SearchEmptyStateClientProps = {
  params: ProductSearchParams;
};

function SearchEmptyStateClient({ params }: SearchEmptyStateClientProps) {
  const { updateParams } = useUpdateProductSearchParams();

  return (
    <SearchEmptyState
      params={params}
      onResetFilters={() => updateParams({}, { clearFilters: true, resetPage: true })}
      onClearSearch={() => updateParams({}, { clearQuery: true, resetPage: true })}
    />
  );
}

export { SearchEmptyStateClient };
