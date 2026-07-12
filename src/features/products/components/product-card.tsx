import Link from "next/link";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ProductBadge } from "@/features/products/components/product-badge";
import { ProductImage } from "@/features/products/components/product-image";
import { ProductPrice } from "@/features/products/components/product-price";
import { ProductRating } from "@/features/products/components/product-rating";
import { AddToCartButton } from "@/features/cart/components/add-to-cart-button";
import { PRODUCT_ROUTES } from "@/features/products/constants";
import { getProductImageAlt } from "@/features/products/utils/product-display";
import type { Product } from "@/features/products/types";
import { WishlistButton } from "@/features/wishlist/components/wishlist-button";
import { cn } from "@/lib/utils";

type ProductCardProps = {
  product: Product;
  href?: string;
  priorityImage?: boolean;
  showWishlistButton?: boolean;
  showAddToCartButton?: boolean;
  className?: string;
};

function ProductCard({
  product,
  href = PRODUCT_ROUTES.detail(product.slug),
  priorityImage = false,
  showWishlistButton = true,
  showAddToCartButton = false,
  className,
}: ProductCardProps) {
  const primaryImage = product.images[0];

  return (
    <article
      data-slot="product-card"
      className={cn("group relative isolate h-full", className)}
      aria-labelledby={`product-title-${product.id}`}
    >
      <Card className="relative h-full gap-0 overflow-hidden py-0 transition-shadow hover:shadow-md">
        {href ? (
          <Link
            href={href}
            aria-label={`View ${product.title}`}
            className="absolute inset-0 z-0 rounded-xl focus-visible:ring-ring focus-visible:ring-2 focus-visible:outline-none"
          />
        ) : null}

        <div className="pointer-events-none relative z-10">
          <div className="relative">
            <ProductImage
              src={product.thumbnail}
              alt={getProductImageAlt(product)}
              width={primaryImage?.width ?? 800}
              height={primaryImage?.height ?? 800}
              priority={priorityImage}
              className="rounded-none"
            />
            <ProductBadge product={product} />
            {showWishlistButton ? (
              <div className="pointer-events-auto absolute top-2 right-2 z-20">
                <WishlistButton productId={product.id} />
              </div>
            ) : null}
          </div>

          <CardHeader className="gap-2 px-4 pt-4 pb-2">
            <p className="text-muted-foreground text-xs font-medium tracking-wide uppercase">
              {product.brand}
            </p>
            <CardTitle
              id={`product-title-${product.id}`}
              className="line-clamp-2 text-sm leading-snug"
            >
              {product.title}
            </CardTitle>
            <CardDescription className="line-clamp-2">
              {product.shortDescription}
            </CardDescription>
          </CardHeader>

          <CardContent className="px-4 pb-2">
            <ProductRating
              averageRating={product.averageRating}
              reviewCount={product.reviewCount}
            />
          </CardContent>

          <CardFooter className="mt-auto flex-col items-stretch gap-3 px-4 pb-4">
            <ProductPrice
              price={product.price}
              currency={product.currency}
              compareAtPrice={product.compareAtPrice}
            />
            {showAddToCartButton ? (
              <div className="pointer-events-auto relative z-20">
                <AddToCartButton
                  product={product}
                  size="sm"
                  className="w-full"
                />
              </div>
            ) : null}
          </CardFooter>
        </div>
      </Card>
    </article>
  );
}

export { ProductCard };
