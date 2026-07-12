import { categoryRepository } from "@/features/categories/repository";
import { categorySlugSchema } from "@/features/categories/schemas";
import type { Category, CategoryListResult } from "@/features/categories/types";
import { CategoryNotFoundError } from "@/features/categories/utils/category-errors";
import { sortCategoriesFeaturedFirst } from "@/features/categories/utils/category-display";

export class CategoryService {
  constructor(
    private readonly repository = categoryRepository,
  ) {}

  async getCategories(): Promise<CategoryListResult> {
    const result = await this.repository.getCategories();

    return {
      ...result,
      items: sortCategoriesFeaturedFirst(result.items),
    };
  }

  async getCategoryBySlug(slug: string): Promise<Category> {
    const validatedSlug = categorySlugSchema.parse(slug);
    const category = await this.repository.getCategoryBySlug(validatedSlug);

    if (!category) {
      throw new CategoryNotFoundError(validatedSlug);
    }

    return category;
  }

  async tryGetCategoryBySlug(slug: string): Promise<Category | null> {
    const validatedSlug = categorySlugSchema.parse(slug);
    return this.repository.getCategoryBySlug(validatedSlug);
  }

  async getFeaturedCategories(): Promise<Category[]> {
    const featured = await this.repository.getFeaturedCategories();
    return sortCategoriesFeaturedFirst(featured);
  }
}

export const categoryService = new CategoryService();
