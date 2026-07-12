import {
  mapProductApiDtoToProduct,
  mapProductListApiResponseToResult,
  mapProductRelatedApiResponseToProducts,
  mapProductReviewsPreviewApiResponseToPreview,
} from "@/features/products/api/product-api.mapper";
import { mapProductSearchParamsToApiParams } from "@/features/products/api/product-search.mapper";
import { HttpProductApi } from "@/features/products/api/http-product.api";
import {
  availableProductFiltersSchema,
  productApiDtoSchema,
  productListApiResponseSchema,
  productRelatedApiResponseSchema,
  productReviewsPreviewApiResponseSchema,
} from "@/features/products/schemas";
import type {
  AvailableProductFilters,
  ProductSearchParams,
  ProductSearchResult,
} from "@/features/products/types/product-search.types";
import type {
  Product,
  ProductListParams,
  ProductListResult,
  ProductReviewsPreview,
} from "@/features/products/types";

export interface ProductRepository {
  getProducts(params: ProductListParams): Promise<ProductListResult>;
  getProductBySlug(slug: string): Promise<Product | null>;
  searchProducts(params: ProductSearchParams): Promise<ProductSearchResult>;
  filterProducts(params: ProductSearchParams): Promise<ProductSearchResult>;
  getAvailableFilters(): Promise<AvailableProductFilters>;
  getRelatedProducts(slug: string): Promise<Product[]>;
  getReviewsPreview(slug: string): Promise<ProductReviewsPreview>;
  getProductsByIds(ids: string[]): Promise<Product[]>;
}

export class HttpProductRepository implements ProductRepository {
  constructor(private readonly api: HttpProductApi = new HttpProductApi()) {}

  async getProducts(params: ProductListParams): Promise<ProductListResult> {
    return this.searchProducts(params);
  }

  async getProductBySlug(slug: string): Promise<Product | null> {
    const response = await this.api.getProductBySlug(slug);
    const validated = productApiDtoSchema.parse(response);
    return mapProductApiDtoToProduct(validated);
  }

  async searchProducts(
    params: ProductSearchParams,
  ): Promise<ProductSearchResult> {
    const apiParams = mapProductSearchParamsToApiParams(params);
    const response = await this.api.searchProducts(apiParams);
    const validated = productListApiResponseSchema.parse(response);
    return mapProductListApiResponseToResult(validated);
  }

  async filterProducts(
    params: ProductSearchParams,
  ): Promise<ProductSearchResult> {
    return this.searchProducts(params);
  }

  async getAvailableFilters(): Promise<AvailableProductFilters> {
    const response = await this.api.getAvailableFilters();
    return availableProductFiltersSchema.parse(response);
  }

  async getRelatedProducts(slug: string): Promise<Product[]> {
    const response = await this.api.getRelatedProducts(slug);
    const validated = productRelatedApiResponseSchema.parse(response);
    return mapProductRelatedApiResponseToProducts(validated);
  }

  async getReviewsPreview(slug: string): Promise<ProductReviewsPreview> {
    const response = await this.api.getReviewsPreview(slug);
    const validated = productReviewsPreviewApiResponseSchema.parse(response);
    return mapProductReviewsPreviewApiResponseToPreview(validated);
  }

  async getProductsByIds(ids: string[]): Promise<Product[]> {
    if (ids.length === 0) {
      return [];
    }

    const response = await this.api.searchProducts({
      page: 1,
      limit: 100,
    });
    const validated = productListApiResponseSchema.parse(response);
    const idSet = new Set(ids);

    return mapProductListApiResponseToResult(validated).items.filter((product) =>
      idSet.has(product.id),
    );
  }
}

export { mapProductApiDtoToProduct };
