import { CATEGORY_ROUTES } from "@/features/categories/constants";
import type { Category } from "@/features/categories/types";

export function getCategoryImageAlt(category: Category): string {
  return category.image.alt || `${category.name} category`;
}

export function getCategoryBannerAlt(category: Category): string {
  return category.banner?.alt || `${category.name} category banner`;
}

export function getCategoryProductsHref(category: Category): string {
  return CATEGORY_ROUTES.products(category.slug);
}

export function sortCategoriesByName(categories: Category[]): Category[] {
  return [...categories].sort((left, right) =>
    left.name.localeCompare(right.name),
  );
}

export function sortCategoriesFeaturedFirst(categories: Category[]): Category[] {
  return [...categories].sort((left, right) => {
    if (left.isFeatured !== right.isFeatured) {
      return left.isFeatured ? -1 : 1;
    }

    return left.name.localeCompare(right.name);
  });
}
