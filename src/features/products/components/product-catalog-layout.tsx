import { FilterSidebar } from "@/features/products/filters/components/filter-sidebar";
import { ProductCatalogControls } from "@/features/products/components/product-catalog-controls";
import type { AvailableProductFilters } from "@/features/products/types/product-search.types";

type ProductCatalogLayoutProps = {
  availableFilters: AvailableProductFilters;
  children: React.ReactNode;
};

function ProductCatalogLayout({
  availableFilters,
  children,
}: ProductCatalogLayoutProps) {
  return (
    <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
      <div className="hidden w-64 shrink-0 lg:block">
        <FilterSidebar availableFilters={availableFilters} />
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-8">
        <ProductCatalogControls availableFilters={availableFilters} />
        {children}
      </div>
    </div>
  );
}

export { ProductCatalogLayout };
