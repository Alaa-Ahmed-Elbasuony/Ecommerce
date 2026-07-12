import { PRODUCT_SEARCH_URL_PARAMS } from "@/features/products/constants/product-search.constants";
import type { ProductSearchParams } from "@/features/products/types/product-search.types";
import { SEO_CANONICAL_ALLOWED_SEARCH_PARAMS } from "@/shared/seo/constants";
import { buildCanonicalUrl } from "@/shared/seo/utils/canonical";

function toSearchParamsRecord(
  params: ProductSearchParams,
): Record<string, string | string[] | undefined> {
  const record: Record<string, string | string[] | undefined> = {};

  if (params.q) {
    record[PRODUCT_SEARCH_URL_PARAMS.q] = params.q;
  }

  if (params.category) {
    record[PRODUCT_SEARCH_URL_PARAMS.category] = params.category;
  }

  if (params.brand) {
    record[PRODUCT_SEARCH_URL_PARAMS.brand] = params.brand;
  }

  if (params.page && params.page > 1) {
    record[PRODUCT_SEARCH_URL_PARAMS.page] = String(params.page);
  }

  return record;
}

export function buildProductsListingCanonicalUrl(
  params: ProductSearchParams,
): string {
  const hasFiltersBeyondCanonical =
    Boolean(params.minPrice) ||
    Boolean(params.maxPrice) ||
    Boolean(params.rating) ||
    Boolean(params.availability) ||
    Boolean(params.sort) ||
    Boolean(params.limit);

  if (hasFiltersBeyondCanonical) {
    return buildCanonicalUrl({ path: "/products" });
  }

  return buildCanonicalUrl({
    path: "/products",
    searchParams: toSearchParamsRecord(params),
    allowedParams: [...SEO_CANONICAL_ALLOWED_SEARCH_PARAMS],
  });
}

export function buildProductsListingTitle(params: ProductSearchParams): string {
  if (params.q) {
    return `Search: ${params.q}`;
  }

  if (params.category && params.brand) {
    return `${params.category} — ${params.brand}`;
  }

  if (params.category) {
    return params.category;
  }

  if (params.brand) {
    return `${params.brand} Products`;
  }

  if (params.page && params.page > 1) {
    return `Products — Page ${params.page}`;
  }

  return "Products";
}

export function buildProductsListingDescription(
  params: ProductSearchParams,
  siteName: string,
): string {
  if (params.q) {
    return `Search results for "${params.q}" at ${siteName}.`;
  }

  if (params.category && params.brand) {
    return `Shop ${params.brand} products in ${params.category} at ${siteName}.`;
  }

  if (params.category) {
    return `Browse ${params.category} products at ${siteName}.`;
  }

  if (params.brand) {
    return `Discover products from ${params.brand} at ${siteName}.`;
  }

  if (params.page && params.page > 1) {
    return `Browse page ${params.page} of the product catalog at ${siteName}.`;
  }

  return `Browse the full product catalog at ${siteName}.`;
}

export function shouldNoIndexProductsListing(
  params: ProductSearchParams,
): boolean {
  return (
    Boolean(params.minPrice) ||
    Boolean(params.maxPrice) ||
    Boolean(params.rating) ||
    Boolean(params.availability) ||
    Boolean(params.sort)
  );
}
