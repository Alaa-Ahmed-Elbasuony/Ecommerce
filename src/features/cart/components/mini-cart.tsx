"use client";

import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { CartBadge } from "@/features/cart/components/cart-badge";
import { MiniCartItem } from "@/features/cart/components/mini-cart-item";
import { MiniCartSkeleton } from "@/features/cart/components/cart-skeleton";
import { EmptyCart } from "@/features/cart/components/empty-cart";
import { CART_LABELS, CART_ROUTES } from "@/features/cart/constants";
import { useCart } from "@/features/cart/hooks";
import { CHECKOUT_ROUTES } from "@/features/checkout/constants";
import { formatPrice } from "@/features/products/utils/format-price";
import { cn } from "@/lib/utils";
import { ShoppingCart } from "lucide-react";

type MiniCartProps = {
  className?: string;
};

function MiniCart({ className }: MiniCartProps) {
  const { data: cart, isLoading } = useCart();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={CART_LABELS.miniCartTitle}
        className={cn(
          buttonVariants({ variant: "ghost", size: "icon" }),
          "relative",
          className,
        )}
      >
        <ShoppingCart aria-hidden />
        <CartBadge className="absolute -top-1 -right-1" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-80 p-0">
        <div className="border-border border-b px-4 py-3">
          <h2 className="text-sm font-semibold">{CART_LABELS.miniCartTitle}</h2>
        </div>

        {isLoading ? <MiniCartSkeleton /> : null}

        {!isLoading && (!cart || cart.items.length === 0) ? (
          <div className="p-4">
            <EmptyCart />
          </div>
        ) : null}

        {!isLoading && cart && cart.items.length > 0 ? (
          <div className="space-y-4 p-4">
            <div
              className="max-h-64 space-y-3 overflow-y-auto"
              aria-live="polite"
            >
              {cart.items.map((item) => (
                <MiniCartItem
                  key={item.id}
                  item={item}
                  currency={cart.currency}
                />
              ))}
            </div>
            <div className="border-border flex items-center justify-between border-t pt-3 text-sm font-semibold">
              <span>{CART_LABELS.total}</span>
              <span>{formatPrice(cart.total, cart.currency)}</span>
            </div>
            <div className="grid gap-2">
              <Link
                href={CART_ROUTES.list}
                className={cn(buttonVariants({ variant: "outline" }), "w-full")}
              >
                {CART_LABELS.viewCart}
              </Link>
              <Link
                href={CHECKOUT_ROUTES.checkout}
                className={cn(buttonVariants({ variant: "default" }), "w-full")}
              >
                {CART_LABELS.checkout}
              </Link>
            </div>
          </div>
        ) : null}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

type CartButtonProps = {
  className?: string;
};

function CartButton({ className }: CartButtonProps) {
  return <MiniCart className={className} />;
}

export { CartButton, MiniCart };
