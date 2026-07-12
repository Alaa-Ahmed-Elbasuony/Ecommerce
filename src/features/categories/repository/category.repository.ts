import {
  mapCategoryApiDtoToCategory,
  mapCategoryListApiResponseToResult,
} from "@/features/categories/api/category-api.mapper";
import { HttpCategoryApi } from "@/features/categories/api/http-category.api";
import {
  categoryApiDtoSchema,
  categoryListApiResponseSchema,
} from "@/features/categories/schemas";
import type { Category, CategoryListResult } from "@/features/categories/types";

export interface CategoryRepository {
  getCategories(): Promise<CategoryListResult>;
  getCategoryBySlug(slug: string): Promise<Category | null>;
  getFeaturedCategories(): Promise<Category[]>;
}

export class HttpCategoryRepository implements CategoryRepository {
  constructor(private readonly api: HttpCategoryApi = new HttpCategoryApi()) {}

  async getCategories(): Promise<CategoryListResult> {
    const response = await this.api.getCategories();
    const validated = categoryListApiResponseSchema.parse(response);
    return mapCategoryListApiResponseToResult(validated);
  }

  async getCategoryBySlug(slug: string): Promise<Category | null> {
    const response = await this.api.getCategoryBySlug(slug);
    const validated = categoryApiDtoSchema.parse(response);
    return mapCategoryApiDtoToCategory(validated);
  }

  async getFeaturedCategories(): Promise<Category[]> {
    const result = await this.getCategories();
    return result.items.filter((category) => category.isFeatured);
  }
}
