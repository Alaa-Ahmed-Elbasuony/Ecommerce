"use client";

import { useState } from "react";

import { CouponInput } from "@/features/checkout/components/coupon-input";
import { QuantitySelector } from "@/features/cart/components/quantity-selector";
import { CartTotals } from "@/features/cart/components/cart-totals";
import { CART_LABELS, CART_QUANTITY_RULES } from "@/features/cart/constants";
import { useUpdateCartItem } from "@/features/cart/hooks";
import type { Cart } from "@/features/cart/types";
import { getMaxAllowedQuantity } from "@/features/cart/utils";
import { CHECKOUT_LABELS } from "@/features/checkout/constants";
import { formatPrice } from "@/features/products/utils/format-price";
import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";
import Image from "next/image";

type OrderSummarySidebarProps = {
  cart: Cart;
  className?: string;
  showQuantityControls?: boolean;
  collapsible?: boolean;
  defaultExpanded?: boolean;
};

function OrderSummarySidebar({
  cart,
  className,
  showQuantityControls = true,
  collapsible = false,
  defaultExpanded = false,
}: OrderSummarySidebarProps) {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);

  const content = (
    <div className="space-y-5">
      <ul className="max-h-72 space-y-4 overflow-y-auto pr-1" aria-label="Cart items">
        {cart.items.map((item) => (
          <OrderSummaryItem
            key={item.id}
            item={item}
            currency={cart.currency}
            showQuantityControls={showQuantityControls}
          />
        ))}
      </ul>

      <CouponInput />

      <CartTotals cart={cart} />
    </div>
  );

  if (collapsible) {
    return (
      <aside
        data-slot="order-summary-mobile"
        className={cn(
          "border-border/60 bg-card/80 shadow-sm overflow-hidden rounded-2xl border backdrop-blur-sm",
          className,
        )}
        aria-label={CHECKOUT_LABELS.orderSummary}
      >
        <button
          type="button"
          className="flex w-full items-center justify-between gap-3 px-4 py-4 text-left transition-colors duration-200 hover:bg-muted/30"
          onClick={() => setIsExpanded((value) => !value)}
          aria-expanded={isExpanded}
        >
          <div className="min-w-0">
            <p className="text-sm font-semibold">{CHECKOUT_LABELS.mobileOrderSummary}</p>
            <p className="text-muted-foreground truncate text-xs">
              {cart.items.length} {cart.items.length === 1 ? "item" : "items"} ·{" "}
              {formatPrice(cart.total, cart.currency)}
            </p>
          </div>
          <ChevronDown
            className={cn(
              "text-muted-foreground size-4 shrink-0 transition-transform duration-200",
              isExpanded && "rotate-180",
            )}
            aria-hidden="true"
          />
        </button>

        <div
          className={cn(
            "grid transition-all duration-200",
            isExpanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
          )}
        >
          <div className="overflow-hidden">
            <div className="border-border/60 space-y-5 border-t px-4 pt-4 pb-4">
              {content}
            </div>
          </div>
        </div>
      </aside>
    );
  }

  return (
    <aside
      data-slot="order-summary-sidebar"
      className={cn(
        "border-border/60 bg-card/80 shadow-md space-y-5 rounded-2xl border p-5 backdrop-blur-sm",
        className,
      )}
      aria-label={CHECKOUT_LABELS.orderSummary}
    >
      <h2 className="text-lg font-semibold tracking-tight">
        {CHECKOUT_LABELS.orderSummary}
      </h2>
      {content}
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
      <div className="bg-muted relative size-14 shrink-0 overflow-hidden rounded-xl">
        <Image
          src={item.thumbnail}
          alt=""
          fill
          sizes="56px"
          className="object-cover"
        />
      </div>
      <div className="min-w-0 flex-1 space-y-1.5">
        <p className="line-clamp-2 font-medium leading-snug">{item.title}</p>
        {(item.color || item.size) && (
          <p className="text-muted-foreground text-xs">
            {[item.color ? `Color: ${item.color}` : null, item.size ? `Size: ${item.size}` : null]
              .filter(Boolean)
              .join(" · ")}
          </p>
        )}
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
          <span className="text-foreground">
            {formatPrice(item.totalPrice, currency)}
          </span>
        </p>
      </div>
    </li>
  );
}

export { OrderSummarySidebar };
