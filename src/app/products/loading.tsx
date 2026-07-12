import { AppContainer } from "@/components/layout/app-container";
import { SectionHeading } from "@/components/ui/section-heading";
import { FilterSkeleton } from "@/features/products/filters/components/filter-skeleton";
import { ResultSkeleton } from "@/features/products/search/components/result-skeleton";
import { SearchSkeleton } from "@/features/products/search/components/search-skeleton";
import { PRODUCT_DEFAULT_LIMIT } from "@/features/products/constants";

export default function ProductsLoading() {
  return (
    <AppContainer as="section" className="flex flex-col gap-8 py-16">
      <SectionHeading
        as="h1"
        eyebrow="Catalog"
        title="All Products"
        description="Loading products..."
      />

      <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
        <div className="hidden w-64 shrink-0 lg:block">
          <FilterSkeleton />
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-8">
          <SearchSkeleton />
          <ResultSkeleton count={PRODUCT_DEFAULT_LIMIT} />
        </div>
      </div>
    </AppContainer>
  );
}
