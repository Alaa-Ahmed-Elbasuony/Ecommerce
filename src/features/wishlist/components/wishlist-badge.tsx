"use client";

import { Badge } from "@/components/ui/badge";
import { getWishlistCount } from "@/features/wishlist/utils";
import { useWishlist, useWishlistCount } from "@/features/wishlist/hooks";
import { authTokenManager } from "@/shared/api/auth/token-manager";
import { cn } from "@/lib/utils";

type WishlistBadgeProps = {
  className?: string;
};

function WishlistBadge({ className }: WishlistBadgeProps) {
  const { data: count = 0 } = useWishlistCount({
    enabled: authTokenManager.hasAccessToken(),
  });

  if (count <= 0) {
    return null;
  }

  return (
    <Badge
      data-slot="wishlist-badge"
      variant="secondary"
      className={cn("min-w-5 justify-center px-1.5", className)}
      aria-label={`${count} wishlist items`}
    >
      {count}
    </Badge>
  );
}

type WishlistCounterProps = {
  className?: string;
};

function WishlistCounter({ className }: WishlistCounterProps) {
  const { data: wishlist, isLoading } = useWishlist({
    enabled: authTokenManager.hasAccessToken(),
  });
  const count = getWishlistCount(wishlist);

  return (
    <span
      data-slot="wishlist-counter"
      className={className}
      aria-live="polite"
      aria-label={`Wishlist count: ${count}`}
    >
      {isLoading ? "…" : count}
    </span>
  );
}

export { WishlistBadge, WishlistCounter };
