"use client";

import { Badge } from "@/components/ui/badge";
import { useCartCount } from "@/features/cart/hooks";
import { cn } from "@/lib/utils";

type CartBadgeProps = {
  className?: string;
};

function CartBadge({ className }: CartBadgeProps) {
  const { data: count = 0 } = useCartCount();

  if (count <= 0) {
    return null;
  }

  return (
    <Badge
      data-slot="cart-badge"
      variant="secondary"
      className={cn("min-w-5 justify-center px-1.5", className)}
      aria-label={`${count} cart items`}
    >
      {count}
    </Badge>
  );
}

export { CartBadge };
