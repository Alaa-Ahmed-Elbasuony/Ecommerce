"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { CartBadge } from "@/features/cart/components/cart-badge";
import { CART_ROUTES } from "@/features/cart/constants";
import { cn } from "@/lib/utils";

type CartHeaderLinkProps = {
  className?: string;
};

function CartHeaderLink({ className }: CartHeaderLinkProps) {
  return (
    <Link
      href={CART_ROUTES.list}
      aria-label="Cart"
      title="Cart"
      className={cn(
        buttonVariants({ variant: "ghost", size: "icon" }),
        "relative",
        className,
      )}
    >
      <ShoppingCart aria-hidden />
      <CartBadge className="absolute -top-1 -right-1" />
    </Link>
  );
}

export { CartHeaderLink };
