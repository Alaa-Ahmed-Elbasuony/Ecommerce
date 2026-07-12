import type { Metadata } from "next";

import {
  CategoriesListing,
  CategoryEmptyState,
  CategoryHero,
  FeaturedCategories,
} from "@/features/categories/components";
import {
  getCachedCategories,
  getCachedFeaturedCategories,
} from "@/shared/cache/cached-category.service";
import { JsonLdScript } from "@/shared/seo/components/json-ld-script";
import { createCategoriesMetadata } from "@/shared/seo/metadata";
import { buildCollectionPageSchema } from "@/shared/seo/structured-data";

export const metadata: Metadata = createCategoriesMetadata();

export const revalidate = 60;

export default async function CategoriesPage() {
  const [categoriesResult, featuredCategories] = await Promise.all([
    getCachedCategories(),
    getCachedFeaturedCategories(),
  ]);

  const { items: categories } = categoriesResult;

  return (
    <>
      <JsonLdScript
        id="categories-jsonld"
        data={buildCollectionPageSchema({
          name: "Product Categories",
          description:
            "Browse all product categories available in our ecommerce store.",
          path: "/categories",
          items: categories.map((category) => ({
            name: category.name,
            url: `/products?category=${category.slug}`,
          })),
        })}
      />

      <CategoryHero />

      {categories.length === 0 ? (
        <div className="py-16">
          <CategoryEmptyState />
        </div>
      ) : (
        <>
          <FeaturedCategories categories={featuredCategories} />
          <CategoriesListing categories={categories} />
        </>
      )}
    </>
  );
}
