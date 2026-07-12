import { SearchX } from "lucide-react";

import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { hasActiveFilters } from "@/features/products/filters/utils/active-filters";
import type { ProductSearchParams } from "@/features/products/types/product-search.types";

type SearchEmptyStateProps = {
  params: ProductSearchParams;
  onResetFilters: () => void;
  onClearSearch: () => void;
};

function NoResultsIllustration() {
  return <SearchX className="size-5" aria-hidden />;
}

function SearchEmptyState({
  params,
  onResetFilters,
  onClearSearch,
}: SearchEmptyStateProps) {
  const hasQuery = Boolean(params.q);
  const hasFilters = hasActiveFilters(params);

  const descriptionParts: string[] = [];

  if (hasQuery) {
    descriptionParts.push(`No products matched "${params.q}".`);
  } else {
    descriptionParts.push("No products matched your current filters.");
  }

  if (hasFilters) {
    descriptionParts.push("Try adjusting or clearing your filters.");
  }

  return (
    <EmptyState
      icon={<NoResultsIllustration />}
      title="No results found"
      description={descriptionParts.join(" ")}
      action={
        <div className="flex flex-wrap items-center justify-center gap-2">
          {hasFilters ? (
            <Button type="button" variant="outline" onClick={onResetFilters}>
              Reset filters
            </Button>
          ) : null}
          {hasQuery ? (
            <Button type="button" variant="default" onClick={onClearSearch}>
              Clear search
            </Button>
          ) : null}
        </div>
      }
    />
  );
}

export { NoResultsIllustration, SearchEmptyState };
