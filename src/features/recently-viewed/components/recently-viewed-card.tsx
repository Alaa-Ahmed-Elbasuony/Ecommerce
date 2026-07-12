import Link from "next/link";

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ProductImage } from "@/features/products/components/product-image";
import { ProductPrice } from "@/features/products/components/product-price";
import { PRODUCT_ROUTES } from "@/features/products/constants";
import type { RecentlyViewedItem } from "@/features/recently-viewed/types";
import { cn } from "@/lib/utils";

type RecentlyViewedCardProps = {
  item: RecentlyViewedItem;
  priorityImage?: boolean;
  className?: string;
};

function RecentlyViewedCard({
  item,
  priorityImage = false,
  className,
}: RecentlyViewedCardProps) {
  return (
    <article
      data-slot="recently-viewed-card"
      className={cn("group relative isolate h-full", className)}
      aria-labelledby={`recently-viewed-title-${item.productId}`}
    >
      <Card className="relative h-full gap-0 overflow-hidden py-0 transition-shadow hover:shadow-md">
        <Link
          href={PRODUCT_ROUTES.detail(item.slug)}
          aria-label={`View ${item.title}`}
          className="absolute inset-0 z-0 rounded-xl focus-visible:ring-ring focus-visible:ring-2 focus-visible:outline-none"
        />

        <div className="pointer-events-none relative z-10">
          <ProductImage
            src={item.thumbnail}
            alt={item.title}
            priority={priorityImage}
            className="rounded-none"
          />

          <CardHeader className="gap-2 px-4 pt-4 pb-2">
            <CardTitle
              id={`recently-viewed-title-${item.productId}`}
              className="line-clamp-2 text-sm leading-snug"
            >
              {item.title}
            </CardTitle>
          </CardHeader>

          <CardContent className="px-4 pb-2">
            <ProductPrice price={item.price} currency={item.currency} />
          </CardContent>

          <CardFooter className="mt-auto px-4 pb-4" />
        </div>
      </Card>
    </article>
  );
}

export { RecentlyViewedCard };
