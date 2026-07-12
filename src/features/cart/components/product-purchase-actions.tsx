"use client";

import { useState } from "react";

import { AddToCartButton } from "@/features/cart/components/add-to-cart-button";
import { QuantitySelector } from "@/features/cart/components/quantity-selector";
import { CART_QUANTITY_RULES } from "@/features/cart/constants";
import { getMaxAllowedQuantity } from "@/features/cart/utils";
import { VariantSelector } from "@/features/products/components/product-variants/variant-selector";
import type { Product } from "@/features/products/types";
import { cn } from "@/lib/utils";

type ProductPurchaseActionsProps = {
  product: Product;
  className?: string;
};

function ProductPurchaseActions({
  product,
  className,
}: ProductPurchaseActionsProps) {
  const [quantity, setQuantity] = useState<number>(CART_QUANTITY_RULES.min);
  const maxQuantity = getMaxAllowedQuantity(
    product.stockStatus,
    product.stockQuantity,
  );

  return (
    <div
      data-slot="product-purchase-actions"
      className={cn("space-y-4", className)}
    >
      <VariantSelector variants={product.variants} />
      <QuantitySelector
        value={quantity}
        max={maxQuantity}
        onChange={setQuantity}
        itemLabel={`${product.title} quantity`}
        disabled={product.stockStatus === "out_of_stock"}
      />
      <AddToCartButton
        product={product}
        quantity={quantity}
        className="w-full"
      />
    </div>
  );
}

export { ProductPurchaseActions };
