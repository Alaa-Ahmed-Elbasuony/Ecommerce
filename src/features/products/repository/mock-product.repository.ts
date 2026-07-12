import {
  PRODUCT_RELATED_LIMIT,
  PRODUCT_REVIEWS_PREVIEW_LIMIT,
} from "@/features/products/constants";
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
import { mapProductApiDtoToProduct } from "@/features/products/api/product-api.mapper";
import type { ProductRepository } from "@/features/products/repository/product.repository";
import {
  createMockReviewsPreview,
  findMockProductBySlug,
  findMockProductsByIds,
  findMockRelatedProducts,
} from "@/features/products/repository/mock-products.data";
import {
  getMockAvailableFilters,
  searchMockProducts,
} from "@/features/products/repository/mock-product-search";

import { mockNetworkDelay } from "@/shared/utils/mock-delay";

const MOCK_NETWORK_DELAY_MS = 400;

export class MockProductRepository implements ProductRepository {
  async getProducts(params: ProductListParams): Promise<ProductListResult> {
    return this.searchProducts(params);
  }

  async getProductBySlug(slug: string): Promise<Product | null> {
    await mockNetworkDelay(MOCK_NETWORK_DELAY_MS);

    const product = findMockProductBySlug(slug);

    if (!product) {
      return null;
    }

    return mapProductApiDtoToProduct(product);
  }

  async searchProducts(
    params: ProductSearchParams,
  ): Promise<ProductSearchResult> {
    await mockNetworkDelay(MOCK_NETWORK_DELAY_MS);

    const response = searchMockProducts(params);

    return {
      items: response.items.map(mapProductApiDtoToProduct),
      page: response.page,
      limit: response.limit,
      totalItems: response.totalItems,
      totalPages: response.totalPages,
    };
  }

  async filterProducts(
    params: ProductSearchParams,
  ): Promise<ProductSearchResult> {
    return this.searchProducts(params);
  }

  async getAvailableFilters(): Promise<AvailableProductFilters> {
    await mockNetworkDelay(MOCK_NETWORK_DELAY_MS);
    return getMockAvailableFilters();
  }

  async getRelatedProducts(slug: string): Promise<Product[]> {
    await mockNetworkDelay(MOCK_NETWORK_DELAY_MS);

    const relatedProducts = findMockRelatedProducts(slug, PRODUCT_RELATED_LIMIT);

    return relatedProducts.map(mapProductApiDtoToProduct);
  }

  async getReviewsPreview(slug: string): Promise<ProductReviewsPreview> {
    await mockNetworkDelay(MOCK_NETWORK_DELAY_MS);

    const product = findMockProductBySlug(slug);

    if (!product) {
      return {
        averageRating: 0,
        reviewCount: 0,
        items: [],
      };
    }

    return createMockReviewsPreview(product, PRODUCT_REVIEWS_PREVIEW_LIMIT);
  }

  async getProductsByIds(ids: string[]): Promise<Product[]> {
    await mockNetworkDelay(MOCK_NETWORK_DELAY_MS);

    if (ids.length === 0) {
      return [];
    }

    return findMockProductsByIds(ids).map(mapProductApiDtoToProduct);
  }
}
