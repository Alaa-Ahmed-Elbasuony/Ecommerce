import "server-only";

import { cache } from "react";
import { unstable_cache } from "next/cache";

import { productService } from "@/features/products/services";
import type { ProductSearchParams } from "@/features/products/types/product-search.types";

const PRODUCT_REVALIDATE_SECONDS = 60;

export const getCachedProductBySlug = cache((slug: string) =>
  unstable_cache(
    () => productService.getProductBySlug(slug),
    ["product-by-slug", slug],
    { revalidate: PRODUCT_REVALIDATE_SECONDS, tags: [`product:${slug}`] },
  )(),
);

export const getCachedAvailableFilters = cache(() =>
  unstable_cache(
    () => productService.getAvailableFilters(),
    ["product-available-filters"],
    { revalidate: PRODUCT_REVALIDATE_SECONDS, tags: ["product-filters"] },
  )(),
);

export const getCachedRelatedProducts = cache((slug: string) =>
  unstable_cache(
    () => productService.getRelatedProducts(slug),
    ["product-related", slug],
    { revalidate: PRODUCT_REVALIDATE_SECONDS, tags: [`product:${slug}`] },
  )(),
);

export const getCachedReviewsPreview = cache((slug: string) =>
  unstable_cache(
    () => productService.getReviewsPreview(slug),
    ["product-reviews-preview", slug],
    { revalidate: PRODUCT_REVALIDATE_SECONDS, tags: [`product:${slug}`] },
  )(),
);

export const getCachedProductSearch = cache((params: ProductSearchParams) => {
  const key = JSON.stringify(params);

  return unstable_cache(
    () => productService.searchProducts(params),
    ["product-search", key],
    { revalidate: PRODUCT_REVALIDATE_SECONDS, tags: ["product-search"] },
  )();
});
