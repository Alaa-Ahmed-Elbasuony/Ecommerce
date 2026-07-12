"use client";

import { useCallback, useState } from "react";

import { Button } from "@/components/ui/button";
import { CART_LABELS } from "@/features/cart/constants";
import { useAddToCart } from "@/features/cart/hooks";
import { getCartErrorMessage } from "@/features/cart/utils";
import type { Product } from "@/features/products/types";
import { toast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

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
  const [statusMessage, setStatusMessage] = useState("");
  const isOutOfStock = product.stockStatus === "out_of_stock";

  const handleClick = useCallback(() => {
    setStatusMessage("Adding to cart");
    mutate(
      {
        productId: product.id,
        quantity,
        product,
      },
      {
        onSuccess: () => {
          setStatusMessage(CART_LABELS.added);
          toast.success(CART_LABELS.added, {
            description: product.title,
          });
        },
        onError: (mutationError) => {
          setStatusMessage("");
          toast.error(getCartErrorMessage(mutationError));
        },
      },
    );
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
        aria-busy={isPending}
      >
        {isPending ? "Adding..." : CART_LABELS.add}
      </Button>
      {error ? (
        <p className="sr-only" role="alert">
          {getCartErrorMessage(error)}
        </p>
      ) : null}
      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {statusMessage}
      </p>
    </div>
  );
}

export { AddToCartButton };
