import { type ReactNode } from "react";

import { cn } from "@/lib/utils";

type WishlistGridProps = {
  children: ReactNode;
  className?: string;
};

function WishlistGrid({ children, className }: WishlistGridProps) {
  return (
    <ul
      data-slot="wishlist-grid"
      aria-label="Wishlist products"
      className={cn(
        "grid list-none gap-4 sm:grid-cols-2 lg:grid-cols-3",
        className,
      )}
    >
      {children}
    </ul>
  );
}

type WishlistGridItemProps = {
  children: ReactNode;
  className?: string;
};

function WishlistGridItem({ children, className }: WishlistGridItemProps) {
  return <li className={cn("min-w-0", className)}>{children}</li>;
}

export { WishlistGrid, WishlistGridItem };
