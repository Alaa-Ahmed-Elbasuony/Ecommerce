"use client";

import {
  WishlistEmptyState,
  WishlistError,
  WishlistGrid,
  WishlistGridItem,
  WishlistItem,
  WishlistSkeleton,
} from "@/features/wishlist/components";
import { useWishlistProducts } from "@/features/wishlist/hooks";

function WishlistPageContent() {
  const { wishlist, products, isLoading, isError, error, refetch } =
    useWishlistProducts();

  if (isLoading) {
    return <WishlistSkeleton />;
  }

  if (isError) {
    return <WishlistError error={error} onRetry={() => void refetch()} />;
  }

  if (!wishlist || wishlist.items.length === 0) {
    return <WishlistEmptyState />;
  }

  if (products.length === 0) {
    return <WishlistEmptyState />;
  }

  return (
    <WishlistGrid>
      {products.map((product, index) => (
        <WishlistGridItem key={product.id}>
          <WishlistItem product={product} priorityImage={index < 3} />
        </WishlistGridItem>
      ))}
    </WishlistGrid>
  );
}

export { WishlistPageContent };
