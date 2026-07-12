"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useMemo, useTransition } from "react";

import { buildProductSearchUrl } from "@/features/products/search/utils/build-search-url";
import { parseProductSearchParams } from "@/features/products/search/utils/parse-search-params";
import type { ProductSearchParams } from "@/features/products/types/product-search.types";

type UpdateSearchParamsOptions = {
  resetPage?: boolean;
  clearQuery?: boolean;
  clearFilters?: boolean;
};

export function useProductSearchParams(): ProductSearchParams {
  const searchParams = useSearchParams();

  return useMemo(
    () => parseProductSearchParams(Object.fromEntries(searchParams.entries())),
    [searchParams],
  );
}

export function useUpdateProductSearchParams() {
  const router = useRouter();
  const params = useProductSearchParams();
  const [isPending, startTransition] = useTransition();

  const updateParams = useCallback(
    (
      updates: Partial<ProductSearchParams> = {},
      options: UpdateSearchParamsOptions = {},
    ) => {
      const href = buildProductSearchUrl(params, updates, options);

      startTransition(() => {
        router.push(href, { scroll: false });
      });
    },
    [params, router],
  );

  return {
    params,
    updateParams,
    isPending,
  };
}
