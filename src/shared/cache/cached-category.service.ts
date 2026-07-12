import "server-only";

import { cache } from "react";
import { unstable_cache } from "next/cache";

import { categoryService } from "@/features/categories/services";

const CATEGORY_REVALIDATE_SECONDS = 60;

export const getCachedCategories = cache(() =>
  unstable_cache(
    () => categoryService.getCategories(),
    ["categories-list"],
    { revalidate: CATEGORY_REVALIDATE_SECONDS, tags: ["categories"] },
  )(),
);

export const getCachedCategoryBySlug = cache((slug: string) =>
  unstable_cache(
    () => categoryService.getCategoryBySlug(slug),
    ["category-by-slug", slug],
    { revalidate: CATEGORY_REVALIDATE_SECONDS, tags: [`category:${slug}`] },
  )(),
);

export const getCachedFeaturedCategories = cache(() =>
  unstable_cache(
    () => categoryService.getFeaturedCategories(),
    ["categories-featured"],
    { revalidate: CATEGORY_REVALIDATE_SECONDS, tags: ["categories"] },
  )(),
);
