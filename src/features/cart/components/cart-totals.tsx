import { CART_LABELS } from "@/features/cart/constants";
import type { Cart } from "@/features/cart/types";
import { formatPrice } from "@/features/products/utils/format-price";
import { cn } from "@/lib/utils";

type CartTotalsProps = {
  cart: Cart;
  className?: string;
};

function CartTotals({ cart, className }: CartTotalsProps) {
  const rows = [
    { label: CART_LABELS.subtotal, value: cart.subtotal },
    ...(cart.discount > 0
      ? [{ label: CART_LABELS.discount, value: -cart.discount }]
      : []),
    { label: CART_LABELS.shipping, value: cart.shipping },
    { label: CART_LABELS.tax, value: cart.tax },
  ];

  return (
    <dl
      data-slot="cart-totals"
      className={cn("space-y-2 text-sm", className)}
      aria-label="Cart totals"
    >
      {rows.map((row) => (
        <div key={row.label} className="flex items-center justify-between gap-4">
          <dt className="text-muted-foreground">{row.label}</dt>
          <dd className="font-medium">
            {formatPrice(Math.abs(row.value), cart.currency)}
          </dd>
        </div>
      ))}
      <div className="border-border flex items-center justify-between gap-4 border-t pt-3 text-base font-semibold">
        <dt>{CART_LABELS.total}</dt>
        <dd>{formatPrice(cart.total, cart.currency)}</dd>
      </div>
    </dl>
  );
}

export { CartTotals };
