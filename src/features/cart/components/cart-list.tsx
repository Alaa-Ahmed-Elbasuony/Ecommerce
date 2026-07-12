import { CartItemRow } from "@/features/cart/components/cart-item";
import type { CartItem as CartItemType } from "@/features/cart/types";
import type { CurrencyCode } from "@/features/products/types";
import { cn } from "@/lib/utils";

type CartListProps = {
  items: CartItemType[];
  currency: CurrencyCode;
  className?: string;
};

function CartList({ items, currency, className }: CartListProps) {
  return (
    <ul
      data-slot="cart-list"
      className={cn("space-y-4", className)}
      aria-label="Cart items"
    >
      {items.map((item) => (
        <li key={item.id}>
          <CartItemRow item={item} currency={currency} />
        </li>
      ))}
    </ul>
  );
}

export { CartList };
