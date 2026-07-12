"use client";

import { Button } from "@/components/ui/button";
import { CART_LABELS } from "@/features/cart/constants";
import { useAddToCart } from "@/features/cart/hooks";
import { getCartErrorMessage } from "@/features/cart/utils";
import type { Product } from "@/features/products/types";
import { cn } from "@/lib/utils";
import { useCallback } from "react";

type AddToCartButtonProps = {
  product: Product;
  quantity?: number;
  className?: string;
  size?: "default" | "sm" | "lg" | "icon" | "icon-sm";
  disabled?: boolean;
};

function AddToCartButton({
  product,
  quantity = 1,
  className,
  size = "default",
  disabled = false,
}: AddToCartButtonProps) {
  const { mutate, isPending, error } = useAddToCart(product.id);
  const isOutOfStock = product.stockStatus === "out_of_stock";

  const handleClick = useCallback(() => {
    mutate({
      productId: product.id,
      quantity,
      product,
    });
  }, [mutate, product, quantity]);

  return (
    <div className="space-y-2">
      <Button
        type="button"
        size={size}
        disabled={disabled || isPending || isOutOfStock}
        onClick={handleClick}
        className={cn(className)}
        aria-label={CART_LABELS.add}
      >
        {isPending ? "Adding..." : CART_LABELS.add}
      </Button>
      {error ? (
        <p className="text-destructive text-sm" role="alert">
          {getCartErrorMessage(error)}
        </p>
      ) : null}
      <p className="sr-only" aria-live="polite">
        {isPending ? CART_LABELS.added : ""}
      </p>
    </div>
  );
}

export { AddToCartButton };
