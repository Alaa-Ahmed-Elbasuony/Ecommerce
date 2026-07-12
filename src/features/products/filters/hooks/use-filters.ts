"use client";

import { useQuery } from "@tanstack/react-query";

import {
  PRODUCT_QUERY_RETRY_COUNT,
  PRODUCT_QUERY_STALE_TIME_MS,
  PRODUCT_SEARCH_QUERY_KEYS,
} from "@/features/products/constants";
import { productService } from "@/features/products/services";

type UseFiltersOptions = {
  enabled?: boolean;
};

export function useFilters(options: UseFiltersOptions = {}) {
  const { enabled = true } = options;

  return useQuery({
    queryKey: PRODUCT_SEARCH_QUERY_KEYS.filters(),
    queryFn: () => productService.getAvailableFilters(),
    enabled,
    staleTime: PRODUCT_QUERY_STALE_TIME_MS,
    retry: PRODUCT_QUERY_RETRY_COUNT,
  });
}
