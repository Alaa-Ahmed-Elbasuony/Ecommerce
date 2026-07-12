import {
  PRODUCT_DEFAULT_LIMIT,
  PRODUCT_DEFAULT_PAGE,
} from "@/features/products/constants";
import {
  PRODUCT_SEARCH_URL_PARAMS,
} from "@/features/products/constants/product-search.constants";
import { productSearchParamsSchema } from "@/features/products/schemas/product-search.schema";
import type { ProductSearchParams } from "@/features/products/types/product-search.types";

type SearchParamsInput = Record<string, string | string[] | undefined>;

function getSingleParam(
  params: SearchParamsInput,
  key: string,
): string | undefined {
  const value = params[key];

  if (Array.isArray(value)) {
    return value[0];
  }

  return value;
}

export function parseProductSearchParams(
  searchParams: SearchParamsInput,
): ProductSearchParams {
  const parsed = productSearchParamsSchema.safeParse({
    q: getSingleParam(searchParams, PRODUCT_SEARCH_URL_PARAMS.q),
    page: getSingleParam(searchParams, PRODUCT_SEARCH_URL_PARAMS.page),
    limit: getSingleParam(searchParams, PRODUCT_SEARCH_URL_PARAMS.limit),
    sort: getSingleParam(searchParams, PRODUCT_SEARCH_URL_PARAMS.sort),
    category: getSingleParam(searchParams, PRODUCT_SEARCH_URL_PARAMS.category),
    brand: getSingleParam(searchParams, PRODUCT_SEARCH_URL_PARAMS.brand),
    minPrice: getSingleParam(searchParams, PRODUCT_SEARCH_URL_PARAMS.minPrice),
    maxPrice: getSingleParam(searchParams, PRODUCT_SEARCH_URL_PARAMS.maxPrice),
    rating: getSingleParam(searchParams, PRODUCT_SEARCH_URL_PARAMS.rating),
    availability: getSingleParam(
      searchParams,
      PRODUCT_SEARCH_URL_PARAMS.availability,
    ),
  });

  if (parsed.success) {
    return parsed.data;
  }

  return {
    page: PRODUCT_DEFAULT_PAGE,
    limit: PRODUCT_DEFAULT_LIMIT,
  };
}
