"use client";

import Image from "next/image";
import Link from "next/link";

import { QuantitySelector } from "@/features/cart/components/quantity-selector";
import { RemoveCartButton } from "@/features/cart/components/remove-cart-button";
import { CART_QUANTITY_RULES } from "@/features/cart/constants";
import type { CartItem } from "@/features/cart/types";
import { useUpdateCartItem } from "@/features/cart/hooks";
import { getMaxAllowedQuantity } from "@/features/cart/utils";
import { PRODUCT_ROUTES } from "@/features/products/constants";
import { formatPrice } from "@/features/products/utils/format-price";
import type { CurrencyCode } from "@/features/products/types";
import { cn } from "@/lib/utils";

type CartItemProps = {
  item: CartItem;
  currency: CurrencyCode;
  className?: string;
};

function CartItemRow({ item, currency, className }: CartItemProps) {
  const { mutate, isPending } = useUpdateCartItem(item.id);
  const maxQuantity = getMaxAllowedQuantity(
    item.stockStatus,
    CART_QUANTITY_RULES.max,
  );

  return (
    <article
      data-slot="cart-item"
      className={cn(
        "border-border bg-card flex flex-col gap-4 rounded-xl border p-4 sm:flex-row sm:items-center",
        className,
      )}
      aria-labelledby={`cart-item-title-${item.id}`}
    >
      <Link
        href={PRODUCT_ROUTES.detail(item.productSlug)}
        className="relative size-24 shrink-0 overflow-hidden rounded-lg"
        aria-label={`View ${item.title}`}
      >
        <Image
          src={item.thumbnail}
          alt=""
          fill
          sizes="96px"
          className="object-cover"
        />
      </Link>

      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <h3
          id={`cart-item-title-${item.id}`}
          className="line-clamp-2 text-sm font-medium"
        >
          {item.title}
        </h3>
        <p className="text-muted-foreground text-xs">SKU: {item.sku}</p>
        <QuantitySelector
          value={item.quantity}
          max={maxQuantity}
          disabled={isPending}
          itemLabel={`${item.title} quantity`}
          onChange={(quantity) =>
            mutate({
              itemId: item.id,
              quantity,
            })
          }
        />
      </div>

      <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
        <p className="text-sm font-semibold">
          {formatPrice(item.totalPrice, currency)}
        </p>
        <RemoveCartButton itemId={item.id} />
      </div>
    </article>
  );
}

export { CartItemRow };
