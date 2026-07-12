import { apiRequest } from "@/shared/api/client/api-request";
import { PRODUCTS_ENDPOINTS } from "@/shared/api/endpoints/products.endpoints";
import type {
  ProductApiDto,
  ProductListApiParams,
  ProductListApiResponse,
  ProductRelatedApiResponse,
  ProductReviewsPreviewApiResponse,
} from "@/features/products/api/product-api.types";
import type { AvailableProductFilters } from "@/features/products/types/product-search.types";

export class HttpProductApi {
  async getProducts(
    params: ProductListApiParams,
    signal?: AbortSignal,
  ): Promise<ProductListApiResponse> {
    return this.searchProducts(params, signal);
  }

  async searchProducts(
    params: ProductListApiParams,
    signal?: AbortSignal,
  ): Promise<ProductListApiResponse> {
    return apiRequest<ProductListApiResponse>({
      method: "GET",
      url: PRODUCTS_ENDPOINTS.list,
      params: {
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
      },
      config: { signal },
    });
  }

  async getAvailableFilters(
    signal?: AbortSignal,
  ): Promise<AvailableProductFilters> {
    return apiRequest<AvailableProductFilters>({
      method: "GET",
      url: PRODUCTS_ENDPOINTS.filters,
      config: { signal },
    });
  }

  async getProductBySlug(
    slug: string,
    signal?: AbortSignal,
  ): Promise<ProductApiDto> {
    return apiRequest<ProductApiDto>({
      method: "GET",
      url: PRODUCTS_ENDPOINTS.detail(slug),
      config: { signal },
    });
  }

  async getRelatedProducts(
    slug: string,
    signal?: AbortSignal,
  ): Promise<ProductRelatedApiResponse> {
    return apiRequest<ProductRelatedApiResponse>({
      method: "GET",
      url: PRODUCTS_ENDPOINTS.related(slug),
      config: { signal },
    });
  }

  async getReviewsPreview(
    slug: string,
    signal?: AbortSignal,
  ): Promise<ProductReviewsPreviewApiResponse> {
    return apiRequest<ProductReviewsPreviewApiResponse>({
      method: "GET",
      url: PRODUCTS_ENDPOINTS.reviewsPreview(slug),
      config: { signal },
    });
  }
}
