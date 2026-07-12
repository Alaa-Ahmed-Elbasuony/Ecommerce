import Link from "next/link";

import { AppContainer } from "@/components/layout/app-container";
import { buttonVariants } from "@/components/ui/button";
import { CategoryBanner } from "@/features/categories/components/category-banner";
import { CategoryIcon } from "@/features/categories/components/category-icon";
import { CATEGORY_LABELS } from "@/features/categories/constants";
import type { Category } from "@/features/categories/types";
import { getCategoryProductsHref } from "@/features/categories/utils/category-display";
import { cn } from "@/lib/utils";

type CategoryHeroProps = {
  category?: Category | null;
  title?: string;
  description?: string;
  eyebrow?: string;
};

function CategoryHero({
  category,
  title = CATEGORY_LABELS.pageTitle,
  description = CATEGORY_LABELS.pageDescription,
  eyebrow = CATEGORY_LABELS.pageEyebrow,
}: CategoryHeroProps) {
  if (category?.banner) {
    return (
      <CategoryBanner
        category={category}
        title={category.name}
        description={category.description}
        href={getCategoryProductsHref(category)}
      />
    );
  }

  return (
    <section
      data-slot="category-hero"
      aria-labelledby="category-hero-title"
      className="border-border bg-muted/30 border-b"
    >
      <AppContainer className="flex flex-col gap-4 py-16">
        {category ? (
          <div
            aria-hidden
            className="bg-muted text-muted-foreground flex size-12 items-center justify-center rounded-xl"
          >
            <CategoryIcon name={category.icon} className="size-6" />
          </div>
        ) : null}
        <p className="text-muted-foreground text-sm font-medium tracking-wide uppercase">
          {eyebrow}
        </p>
        <h1
          id="category-hero-title"
          className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
        >
          {title}
        </h1>
        <p className="text-muted-foreground max-w-2xl text-base text-pretty sm:text-lg">
          {description}
        </p>
        {category ? (
          <div>
            <Link
              href={getCategoryProductsHref(category)}
              className={cn(buttonVariants({ variant: "default" }))}
            >
              {CATEGORY_LABELS.viewCategory(category.name)}
            </Link>
          </div>
        ) : null}
      </AppContainer>
    </section>
  );
}

export { CategoryHero };
