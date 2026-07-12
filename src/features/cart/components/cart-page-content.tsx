"use client";

import { CartError } from "@/features/cart/components/cart-error";
import { CartList } from "@/features/cart/components/cart-list";
import { CartSkeleton } from "@/features/cart/components/cart-skeleton";
import { CartSummary } from "@/features/cart/components/cart-summary";
import { EmptyCart } from "@/features/cart/components/empty-cart";
import { useCart } from "@/features/cart/hooks";

function CartPageContent() {
  const { data: cart, isLoading, isError, error, refetch } = useCart();

  if (isLoading) {
    return (
      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        <CartSkeleton />
        <CartSkeleton count={1} />
      </div>
    );
  }

  if (isError) {
    return <CartError error={error} onRetry={() => void refetch()} />;
  }

  if (!cart || cart.items.length === 0) {
    return <EmptyCart />;
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
      <CartList items={cart.items} currency={cart.currency} />
      <CartSummary cart={cart} />
    </div>
  );
}

export { CartPageContent };
