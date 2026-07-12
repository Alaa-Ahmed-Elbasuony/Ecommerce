import { AppContainer } from "@/components/layout/app-container";
import { SectionHeading } from "@/components/ui/section-heading";
import { CategoryBanner } from "@/features/categories/components/category-banner";
import { CategoryCard } from "@/features/categories/components/category-card";
import { CategoryGrid, CategoryGridItem } from "@/features/categories/components/category-grid";
import { CATEGORY_LABELS } from "@/features/categories/constants";
import type { Category } from "@/features/categories/types";

type FeaturedCategoriesProps = {
  categories: Category[];
};

function FeaturedCategories({ categories }: FeaturedCategoriesProps) {
  if (categories.length === 0) {
    return null;
  }

  const [primaryCategory, ...secondaryCategories] = categories;

  return (
    <section
      data-slot="featured-categories"
      aria-labelledby="featured-categories-heading"
    >
      {primaryCategory?.banner ? (
        <CategoryBanner
          category={primaryCategory}
          title={primaryCategory.name}
          description={primaryCategory.description}
          priorityImage
        />
      ) : null}

      <AppContainer className="flex flex-col gap-8 py-12">
        <SectionHeading
          title={CATEGORY_LABELS.featuredTitle}
          description={CATEGORY_LABELS.featuredDescription}
        />

        <CategoryGrid aria-label="Featured categories">
          {(primaryCategory?.banner ? secondaryCategories : categories).map(
            (category, index) => (
              <CategoryGridItem key={category.id}>
                <CategoryCard category={category} priorityImage={index < 2} />
              </CategoryGridItem>
            ),
          )}
        </CategoryGrid>
      </AppContainer>
    </section>
  );
}

export { FeaturedCategories };
