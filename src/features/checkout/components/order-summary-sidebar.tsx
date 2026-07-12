"use client";

import Image from "next/image";

import { QuantitySelector } from "@/features/cart/components/quantity-selector";
import { CartTotals } from "@/features/cart/components/cart-totals";
import { CART_LABELS, CART_QUANTITY_RULES } from "@/features/cart/constants";
import { useUpdateCartItem } from "@/features/cart/hooks";
import type { Cart } from "@/features/cart/types";
import { getMaxAllowedQuantity } from "@/features/cart/utils";
import { CHECKOUT_LABELS } from "@/features/checkout/constants";
import { formatPrice } from "@/features/products/utils/format-price";
import { cn } from "@/lib/utils";

type OrderSummarySidebarProps = {
  cart: Cart;
  className?: string;
  showQuantityControls?: boolean;
};

function OrderSummarySidebar({
  cart,
  className,
  showQuantityControls = true,
}: OrderSummarySidebarProps) {
  return (
    <aside
      data-slot="order-summary-sidebar"
      className={cn(
        "border-border bg-card space-y-4 rounded-xl border p-4 lg:sticky lg:top-24",
        className,
      )}
      aria-label={CHECKOUT_LABELS.orderSummary}
    >
      <h2 className="text-lg font-semibold">{CHECKOUT_LABELS.orderSummary}</h2>

      <ul className="max-h-80 space-y-3 overflow-y-auto pr-1" aria-label="Cart items">
        {cart.items.map((item) => (
          <OrderSummaryItem
            key={item.id}
            item={item}
            currency={cart.currency}
            showQuantityControls={showQuantityControls}
          />
        ))}
      </ul>

      <CartTotals cart={cart} />
    </aside>
  );
}

type OrderSummaryItemProps = {
  item: Cart["items"][number];
  currency: Cart["currency"];
  showQuantityControls: boolean;
};

function OrderSummaryItem({
  item,
  currency,
  showQuantityControls,
}: OrderSummaryItemProps) {
  const { mutate, isPending } = useUpdateCartItem(item.id);
  const maxQuantity = getMaxAllowedQuantity(
    item.stockStatus,
    CART_QUANTITY_RULES.max,
  );

  return (
    <li className="flex gap-3 text-sm">
      <div className="relative size-12 shrink-0 overflow-hidden rounded-md">
        <Image
          src={item.thumbnail}
          alt=""
          fill
          sizes="48px"
          className="object-cover"
        />
      </div>
      <div className="min-w-0 flex-1 space-y-1">
        <p className="line-clamp-2 font-medium">{item.title}</p>
        {item.color ? (
          <p className="text-muted-foreground text-xs">Color: {item.color}</p>
        ) : null}
        {item.size ? (
          <p className="text-muted-foreground text-xs">Size: {item.size}</p>
        ) : null}
        {showQuantityControls ? (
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
        ) : (
          <p className="text-muted-foreground text-xs">
            {CART_LABELS.quantityLabel}: {item.quantity}
          </p>
        )}
        <p className="text-xs font-medium">
          {formatPrice(item.unitPrice, currency)} × {item.quantity} ={" "}
          {formatPrice(item.totalPrice, currency)}
        </p>
      </div>
    </li>
  );
}

export { OrderSummarySidebar };
