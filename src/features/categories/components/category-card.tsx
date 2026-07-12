import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CategoryIcon } from "@/features/categories/components/category-icon";
import { CategoryImage } from "@/features/categories/components/category-image";
import { CATEGORY_LABELS } from "@/features/categories/constants";
import type { Category } from "@/features/categories/types";
import {
  getCategoryImageAlt,
  getCategoryProductsHref,
} from "@/features/categories/utils/category-display";
import { cn } from "@/lib/utils";

type CategoryCardProps = {
  category: Category;
  href?: string;
  priorityImage?: boolean;
  className?: string;
};

function CategoryCard({
  category,
  href = getCategoryProductsHref(category),
  priorityImage = false,
  className,
}: CategoryCardProps) {
  return (
    <article
      data-slot="category-card"
      className={cn("group relative isolate h-full", className)}
      aria-labelledby={`category-title-${category.id}`}
    >
      <Card className="relative h-full gap-0 overflow-hidden py-0 transition-shadow hover:shadow-md">
        {href ? (
          <Link
            href={href}
            aria-label={CATEGORY_LABELS.viewCategory(category.name)}
            className="absolute inset-0 z-0 rounded-xl focus-visible:ring-ring focus-visible:ring-2 focus-visible:outline-none"
          />
        ) : null}

        <div className="pointer-events-none relative z-10">
          <CategoryImage
            src={category.image.url}
            alt={getCategoryImageAlt(category)}
            width={category.image.width}
            height={category.image.height}
            priority={priorityImage}
            className="rounded-none"
          />

          <CardHeader className="gap-2 px-4 pt-4 pb-2">
            <div className="flex items-center gap-2">
              <div
                aria-hidden
                className="bg-muted text-muted-foreground flex size-8 items-center justify-center rounded-lg"
              >
                <CategoryIcon name={category.icon} className="size-4" />
              </div>
              {category.isFeatured ? (
                <Badge variant="secondary">Featured</Badge>
              ) : null}
            </div>
            <CardTitle
              id={`category-title-${category.id}`}
              className="line-clamp-1 text-base leading-snug"
            >
              {category.name}
            </CardTitle>
            <CardDescription className="line-clamp-2">
              {category.description}
            </CardDescription>
          </CardHeader>

          <CardContent className="px-4 pb-4">
            <p className="text-muted-foreground text-sm">
              {CATEGORY_LABELS.productCount(category.productCount)}
              {category.children.length > 0
                ? ` · ${category.children.length} subcategories`
                : null}
            </p>
          </CardContent>
        </div>
      </Card>
    </article>
  );
}

export { CategoryCard };
