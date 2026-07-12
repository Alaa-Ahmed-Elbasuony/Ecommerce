import { ProductCard } from "@/features/products/components/product-card";
import { ProductPaginationLinks } from "@/features/products/components/product-pagination-links";
import {
  ProductGrid,
  ProductGridItem,
} from "@/features/products/components/product-grid";
import { SearchEmptyStateClient } from "@/features/products/search/components/search-empty-state-client";
import type {
  ProductSearchParams,
  ProductSearchResult,
} from "@/features/products/types/product-search.types";

type ProductSearchResultsProps = {
  params: ProductSearchParams;
  results: ProductSearchResult;
};

function ProductSearchResults({ params, results }: ProductSearchResultsProps) {
  if (results.items.length === 0) {
    return <SearchEmptyStateClient params={params} />;
  }

  return (
    <div className="flex flex-col gap-8">
      <p className="text-muted-foreground text-sm" aria-live="polite">
        Showing {(results.page - 1) * results.limit + 1}–
        {Math.min(results.page * results.limit, results.totalItems)} of{" "}
        {results.totalItems} products
        {params.q ? ` for "${params.q}"` : ""}
      </p>

      <ProductGrid>
        {results.items.map((product, index) => (
          <ProductGridItem key={product.id}>
            <ProductCard product={product} priorityImage={index < 3} />
          </ProductGridItem>
        ))}
      </ProductGrid>

      <ProductPaginationLinks
        params={params}
        currentPage={results.page}
        totalPages={results.totalPages}
      />
    </div>
  );
}

export { ProductSearchResults };
