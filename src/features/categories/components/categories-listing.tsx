import { AppContainer } from "@/components/layout/app-container";
import { SectionHeading } from "@/components/ui/section-heading";
import { CategoryCard } from "@/features/categories/components/category-card";
import { CategoryGrid, CategoryGridItem } from "@/features/categories/components/category-grid";
import { CATEGORY_LABELS } from "@/features/categories/constants";
import type { Category } from "@/features/categories/types";

type CategoriesListingProps = {
  categories: Category[];
};

function CategoriesListing({ categories }: CategoriesListingProps) {
  return (
    <AppContainer as="section" className="flex flex-col gap-8 py-12">
      <SectionHeading
        as="h2"
        title={CATEGORY_LABELS.allCategoriesTitle}
        description={CATEGORY_LABELS.allCategoriesDescription}
      />

      <CategoryGrid>
        {categories.map((category, index) => (
          <CategoryGridItem key={category.id}>
            <CategoryCard category={category} priorityImage={index < 3} />
          </CategoryGridItem>
        ))}
      </CategoryGrid>
    </AppContainer>
  );
}

export { CategoriesListing };
