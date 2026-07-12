import Image from "next/image";

import type { CartItem as CartItemType } from "@/features/cart/types";
import { formatPrice } from "@/features/products/utils/format-price";
import type { CurrencyCode } from "@/features/products/types";
import { cn } from "@/lib/utils";

type MiniCartItemProps = {
  item: CartItemType;
  currency: CurrencyCode;
  className?: string;
};

function MiniCartItem({ item, currency, className }: MiniCartItemProps) {
  return (
    <div
      data-slot="mini-cart-item"
      className={cn("flex items-center gap-3", className)}
    >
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
        <p className="line-clamp-1 text-sm font-medium">{item.title}</p>
        <p className="text-muted-foreground text-xs">
          {item.quantity} × {formatPrice(item.unitPrice, currency)}
        </p>
      </div>
      <p className="text-sm font-medium">
        {formatPrice(item.totalPrice, currency)}
      </p>
    </div>
  );
}

export { MiniCartItem };
