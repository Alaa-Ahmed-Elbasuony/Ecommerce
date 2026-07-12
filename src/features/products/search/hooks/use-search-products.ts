"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";

import {
  PRODUCT_QUERY_RETRY_COUNT,
  PRODUCT_QUERY_STALE_TIME_MS,
  PRODUCT_SEARCH_QUERY_KEYS,
} from "@/features/products/constants";
import { productService } from "@/features/products/services";
import type { ProductSearchParams } from "@/features/products/types/product-search.types";

type UseSearchProductsOptions = {
  enabled?: boolean;
};

export function useSearchProducts(
  params: ProductSearchParams,
  options: UseSearchProductsOptions = {},
) {
  const { enabled = true } = options;

  return useQuery({
    queryKey: PRODUCT_SEARCH_QUERY_KEYS.search(params),
    queryFn: () => productService.searchProducts(params),
    enabled,
    staleTime: PRODUCT_QUERY_STALE_TIME_MS,
    retry: PRODUCT_QUERY_RETRY_COUNT,
    placeholderData: keepPreviousData,
  });
}
