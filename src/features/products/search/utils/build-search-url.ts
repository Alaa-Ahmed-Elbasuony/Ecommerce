import {
  PRODUCT_DEFAULT_LIMIT,
  PRODUCT_DEFAULT_PAGE,
  PRODUCT_ROUTES,
} from "@/features/products/constants";
import { PRODUCT_SEARCH_URL_PARAMS } from "@/features/products/constants/product-search.constants";
import type { ProductSearchParams } from "@/features/products/types/product-search.types";

type BuildSearchUrlOptions = {
  resetPage?: boolean;
  clearQuery?: boolean;
  clearFilters?: boolean;
};

function appendIfDefined(
  params: URLSearchParams,
  key: string,
  value: string | number | undefined,
) {
  if (value === undefined || value === "") {
    return;
  }

  params.set(key, String(value));
}

export function buildProductSearchParams(
  current: ProductSearchParams,
  updates: Partial<ProductSearchParams> = {},
  options: BuildSearchUrlOptions = {},
): URLSearchParams {
  const next: ProductSearchParams = {
    ...current,
    ...updates,
  };

  if (options.clearQuery) {
    delete next.q;
  }

  if (options.clearFilters) {
    delete next.category;
    delete next.brand;
    delete next.minPrice;
    delete next.maxPrice;
    delete next.rating;
    delete next.availability;
    delete next.sort;
  }

  if (options.resetPage || options.clearQuery || options.clearFilters) {
    next.page = PRODUCT_DEFAULT_PAGE;
  }

  const params = new URLSearchParams();

  appendIfDefined(params, PRODUCT_SEARCH_URL_PARAMS.q, next.q);
  appendIfDefined(params, PRODUCT_SEARCH_URL_PARAMS.sort, next.sort);
  appendIfDefined(params, PRODUCT_SEARCH_URL_PARAMS.category, next.category);
  appendIfDefined(params, PRODUCT_SEARCH_URL_PARAMS.brand, next.brand);
  appendIfDefined(params, PRODUCT_SEARCH_URL_PARAMS.minPrice, next.minPrice);
  appendIfDefined(params, PRODUCT_SEARCH_URL_PARAMS.maxPrice, next.maxPrice);
  appendIfDefined(params, PRODUCT_SEARCH_URL_PARAMS.rating, next.rating);
  appendIfDefined(
    params,
    PRODUCT_SEARCH_URL_PARAMS.availability,
    next.availability,
  );

  if (next.page !== PRODUCT_DEFAULT_PAGE) {
    appendIfDefined(params, PRODUCT_SEARCH_URL_PARAMS.page, next.page);
  }

  if (next.limit !== PRODUCT_DEFAULT_LIMIT) {
    appendIfDefined(params, PRODUCT_SEARCH_URL_PARAMS.limit, next.limit);
  }

  return params;
}

export function buildProductSearchUrl(
  current: ProductSearchParams,
  updates: Partial<ProductSearchParams> = {},
  options: BuildSearchUrlOptions = {},
): string {
  const params = buildProductSearchParams(current, updates, options);
  const queryString = params.toString();

  return queryString
    ? `${PRODUCT_ROUTES.list}?${queryString}`
    : PRODUCT_ROUTES.list;
}
