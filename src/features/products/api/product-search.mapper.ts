import type { ProductSearchParams } from "@/features/products/types/product-search.types";
import type { ProductListApiParams } from "@/features/products/api/product-api.types";

export function mapProductSearchParamsToApiParams(
  params: ProductSearchParams,
): ProductListApiParams {
  return {
    page: params.page,
    limit: params.limit,
    q: params.q,
    category: params.category,
    brand: params.brand,
    minPrice: params.minPrice,
    maxPrice: params.maxPrice,
    rating: params.rating,
    availability: params.availability,
    sort: params.sort,
  };
}
