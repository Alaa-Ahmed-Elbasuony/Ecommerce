import Image from "next/image";
import Link from "next/link";

import { ORDERS_LABELS } from "@/features/orders/constants";
import type { OrderItem as OrderItemType } from "@/features/orders/types";
import { PRODUCT_ROUTES } from "@/features/products/constants";
import { formatPrice } from "@/features/products/utils/format-price";
import type { CurrencyCode } from "@/features/products/types";
import { cn } from "@/lib/utils";

type OrderItemProps = {
  item: OrderItemType;
  currency: CurrencyCode;
  className?: string;
};

function OrderItem({ item, currency, className }: OrderItemProps) {
  return (
    <article
      data-slot="order-item"
      className={cn(
        "border-border bg-card flex gap-4 rounded-xl border p-4",
        className,
      )}
      aria-labelledby={`order-item-title-${item.productId}`}
    >
      <Link
        href={PRODUCT_ROUTES.detail(item.productSlug)}
        className="relative size-20 shrink-0 overflow-hidden rounded-lg"
        aria-label={`View ${item.productName}`}
      >
        <Image
          src={item.thumbnail}
          alt=""
          fill
          sizes="80px"
          className="object-cover"
        />
      </Link>

      <div className="min-w-0 flex-1 space-y-1">
        <h3
          id={`order-item-title-${item.productId}`}
          className="line-clamp-2 text-sm font-medium"
        >
          {item.productName}
        </h3>
        <p className="text-muted-foreground text-xs">
          {ORDERS_LABELS.sku}: {item.sku}
        </p>
        <p className="text-muted-foreground text-xs">
          {ORDERS_LABELS.quantity}: {item.quantity}
        </p>
      </div>

      <div className="text-right text-sm">
        <p className="font-semibold">
          {formatPrice(item.totalPrice, currency)}
        </p>
        <p className="text-muted-foreground text-xs">
          {formatPrice(item.unitPrice, currency)} each
        </p>
      </div>
    </article>
  );
}

export { OrderItem };
