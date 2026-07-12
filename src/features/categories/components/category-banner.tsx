import Link from "next/link";

import { AppContainer } from "@/components/layout/app-container";
import { buttonVariants } from "@/components/ui/button";
import { CategoryImage } from "@/features/categories/components/category-image";
import { CATEGORY_LABELS } from "@/features/categories/constants";
import type { Category } from "@/features/categories/types";
import {
  getCategoryBannerAlt,
  getCategoryProductsHref,
} from "@/features/categories/utils/category-display";
import { cn } from "@/lib/utils";

type CategoryBannerProps = {
  category: Category;
  title: string;
  description: string;
  href?: string;
  priorityImage?: boolean;
};

function CategoryBanner({
  category,
  title,
  description,
  href = getCategoryProductsHref(category),
  priorityImage = false,
}: CategoryBannerProps) {
  if (!category.banner) {
    return null;
  }

  return (
    <section
      data-slot="category-banner"
      aria-labelledby={`category-banner-title-${category.id}`}
      className="border-border relative overflow-hidden border-b"
    >
      <div className="relative">
        <CategoryImage
          src={category.banner.url}
          alt={getCategoryBannerAlt(category)}
          width={category.banner.width}
          height={category.banner.height}
          priority={priorityImage}
          sizes="100vw"
          className="aspect-[4/1] min-h-48 max-h-72"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/70 to-background/30"
        />
      </div>

      <AppContainer className="absolute inset-0 flex flex-col justify-center">
        <div className="max-w-2xl space-y-4">
          <p className="text-muted-foreground text-sm font-medium tracking-wide uppercase">
            Featured
          </p>
          <h2
            id={`category-banner-title-${category.id}`}
            className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
          >
            {title}
          </h2>
          <p className="text-muted-foreground text-base text-pretty sm:text-lg">
            {description}
          </p>
          <Link
            href={href}
            className={cn(buttonVariants({ variant: "default" }))}
          >
            {CATEGORY_LABELS.viewCategory(category.name)}
          </Link>
        </div>
      </AppContainer>
    </section>
  );
}

export { CategoryBanner };
