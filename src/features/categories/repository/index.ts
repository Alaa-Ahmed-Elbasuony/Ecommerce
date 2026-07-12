import type { CategoryRepository } from "@/features/categories/repository/category.repository";
import {
  HttpCategoryRepository,
} from "@/features/categories/repository/category.repository";
import { MockCategoryRepository } from "@/features/categories/repository/mock-category.repository";

export type CategoryDataSource = "mock" | "http";

function resolveCategoryDataSource(): CategoryDataSource {
  const source = process.env.NEXT_PUBLIC_CATEGORY_DATA_SOURCE;

  if (source === "http") {
    return "http";
  }

  return "mock";
}

export function createCategoryRepository(): CategoryRepository {
  const dataSource = resolveCategoryDataSource();

  if (dataSource === "http") {
    return new HttpCategoryRepository();
  }

  return new MockCategoryRepository();
}

export const categoryRepository = createCategoryRepository();
