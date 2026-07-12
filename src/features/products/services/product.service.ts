import { productRepository } from "@/features/products/repository";
import {
  productListParamsSchema,
  productSearchParamsSchema,
  productSlugSchema,
} from "@/features/products/schemas";
import { z } from "zod";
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
import { ProductNotFoundError } from "@/features/products/utils/product-errors";

export class ProductService {
  constructor(
    private readonly repository = productRepository,
  ) {}

  async getProducts(params: ProductListParams): Promise<ProductListResult> {
    const validated = productListParamsSchema.parse(params);

    return this.repository.getProducts({
      page: validated.page,
      limit: validated.limit,
    });
  }

  async searchProducts(
    params: ProductSearchParams,
  ): Promise<ProductSearchResult> {
    const validated = productSearchParamsSchema.parse(params);
    return this.repository.searchProducts(validated);
  }

  async filterProducts(
    params: ProductSearchParams,
  ): Promise<ProductSearchResult> {
    const validated = productSearchParamsSchema.parse(params);
    return this.repository.filterProducts(validated);
  }

  async getAvailableFilters(): Promise<AvailableProductFilters> {
    return this.repository.getAvailableFilters();
  }

  async getProductBySlug(slug: string): Promise<Product> {
    const validatedSlug = productSlugSchema.parse(slug);
    const product = await this.repository.getProductBySlug(validatedSlug);

    if (!product) {
      throw new ProductNotFoundError(validatedSlug);
    }

    return product;
  }

  async tryGetProductBySlug(slug: string): Promise<Product | null> {
    const validatedSlug = productSlugSchema.parse(slug);
    return this.repository.getProductBySlug(validatedSlug);
  }

  async getRelatedProducts(slug: string): Promise<Product[]> {
    const validatedSlug = productSlugSchema.parse(slug);
    return this.repository.getRelatedProducts(validatedSlug);
  }

  async getReviewsPreview(slug: string): Promise<ProductReviewsPreview> {
    const validatedSlug = productSlugSchema.parse(slug);
    return this.repository.getReviewsPreview(validatedSlug);
  }

  async getProductsByIds(ids: string[]): Promise<Product[]> {
    const validatedIds = z.array(z.string().trim().min(1)).parse(ids);
    const products = await this.repository.getProductsByIds(validatedIds);
    const order = new Map(validatedIds.map((id, index) => [id, index]));

    return products.sort(
      (left, right) =>
        (order.get(left.id) ?? Number.MAX_SAFE_INTEGER) -
        (order.get(right.id) ?? Number.MAX_SAFE_INTEGER),
    );
  }
}

export const productService = new ProductService();
