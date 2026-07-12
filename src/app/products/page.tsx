import type { Metadata } from "next";

import { AppContainer } from "@/components/layout/app-container";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  ProductCatalogLayout,
  ProductSearchResults,
} from "@/features/products/components";
import { parseProductSearchParams } from "@/features/products/search/utils/parse-search-params";
import {
  getCachedAvailableFilters,
  getCachedProductSearch,
} from "@/shared/cache/cached-product.service";
import { createCategoryMetadata } from "@/shared/seo/metadata";

type ProductsPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata({
  searchParams,
}: ProductsPageProps): Promise<Metadata> {
  const params = parseProductSearchParams(await searchParams);

  return createCategoryMetadata({ params });
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = parseProductSearchParams(await searchParams);

  const [results, availableFilters] = await Promise.all([
    getCachedProductSearch(params),
    getCachedAvailableFilters(),
  ]);

  const headingTitle = params.q
    ? `Results for "${params.q}"`
    : "All Products";

  const headingDescription = params.q
    ? "Refine your search with filters and sorting to find exactly what you need."
    : "Explore our curated collection of products. Search, filter, and sort to discover items across every category.";

  return (
    <AppContainer as="section" className="flex flex-col gap-8 py-16">
      <SectionHeading
        as="h1"
        eyebrow="Catalog"
        title={headingTitle}
        description={headingDescription}
      />

      <ProductCatalogLayout availableFilters={availableFilters}>
        <ProductSearchResults params={params} results={results} />
      </ProductCatalogLayout>
    </AppContainer>
  );
}
