import Image from "next/image";

import { CART_LABELS } from "@/features/cart/constants";
import { CartTotals } from "@/features/cart/components/cart-totals";
import type { CheckoutSummary } from "@/features/checkout/types";
import { CHECKOUT_LABELS } from "@/features/checkout/constants";
import { cn } from "@/lib/utils";

type OrderSummaryProps = {
  summary: CheckoutSummary;
  className?: string;
};

function OrderSummary({ summary, className }: OrderSummaryProps) {
  const cartLikeSummary = {
    id: "checkout-summary",
    items: [],
    subtotal: summary.subtotal,
    discount: summary.discount,
    shipping: summary.shipping,
    tax: summary.tax,
    total: summary.total,
    currency: summary.currency,
    coupon: null,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  return (
    <aside
      data-slot="order-summary"
      className={cn(
        "border-border bg-card space-y-4 rounded-xl border p-4",
        className,
      )}
      aria-label={CHECKOUT_LABELS.orderSummary}
    >
      <h2 className="text-lg font-semibold">{CHECKOUT_LABELS.orderSummary}</h2>
      <ul className="space-y-3" aria-label="Order items">
        {summary.items.map((item) => (
          <li key={item.id} className="flex items-center gap-3 text-sm">
            <div className="relative size-12 shrink-0 overflow-hidden rounded-md">
              <Image
                src={item.thumbnail}
                alt=""
                fill
                sizes="48px"
                className="object-cover"
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="line-clamp-1 font-medium">{item.title}</p>
              <p className="text-muted-foreground text-xs">
                {CART_LABELS.quantityLabel}: {item.quantity}
              </p>
            </div>
          </li>
        ))}
      </ul>
      <CartTotals cart={cartLikeSummary} />
    </aside>
  );
}

export { OrderSummary };
