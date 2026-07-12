import { ProductCard } from "@/features/products/components/product-card";
import type { Product } from "@/features/products/types";
import { RemoveWishlistButton } from "@/features/wishlist/components/remove-wishlist-button";
import { cn } from "@/lib/utils";

type WishlistCardProps = {
  product: Product;
  priorityImage?: boolean;
  className?: string;
};

function WishlistCard({
  product,
  priorityImage = false,
  className,
}: WishlistCardProps) {
  return (
    <article
      data-slot="wishlist-card"
      className={cn("flex h-full flex-col gap-3", className)}
    >
      <ProductCard
        product={product}
        priorityImage={priorityImage}
        showWishlistButton
      />
      <RemoveWishlistButton productId={product.id} />
    </article>
  );
}

type WishlistItemProps = {
  product: Product;
  priorityImage?: boolean;
  className?: string;
};

function WishlistItem({
  product,
  priorityImage = false,
  className,
}: WishlistItemProps) {
  return (
    <WishlistCard
      product={product}
      priorityImage={priorityImage}
      className={className}
    />
  );
}

export { WishlistCard, WishlistItem };
