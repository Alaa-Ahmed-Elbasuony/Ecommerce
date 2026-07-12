import { mapCategoryApiDtoToCategory } from "@/features/categories/api/category-api.mapper";
import type { CategoryRepository } from "@/features/categories/repository/category.repository";
import {
  findMockCategoryBySlug,
  getMockFeaturedCategories,
  getMockTopLevelCategories,
} from "@/features/categories/repository/mock-categories.data";
import type { Category, CategoryListResult } from "@/features/categories/types";
import { mockNetworkDelay } from "@/shared/utils/mock-delay";

const MOCK_NETWORK_DELAY_MS = 400;

export class MockCategoryRepository implements CategoryRepository {
  async getCategories(): Promise<CategoryListResult> {
    await mockNetworkDelay(MOCK_NETWORK_DELAY_MS);

    const items = getMockTopLevelCategories().map(mapCategoryApiDtoToCategory);

    return {
      items,
      totalItems: items.length,
    };
  }

  async getCategoryBySlug(slug: string): Promise<Category | null> {
    await mockNetworkDelay(MOCK_NETWORK_DELAY_MS);

    const category = findMockCategoryBySlug(slug);

    if (!category) {
      return null;
    }

    return mapCategoryApiDtoToCategory(category);
  }

  async getFeaturedCategories(): Promise<Category[]> {
    await mockNetworkDelay(MOCK_NETWORK_DELAY_MS);

    return getMockFeaturedCategories().map(mapCategoryApiDtoToCategory);
  }
}
