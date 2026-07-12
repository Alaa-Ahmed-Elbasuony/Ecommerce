import Image from "next/image";
import Link from "next/link";

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { OrderStatusBadge } from "@/features/orders/components/order-status-badge";
import { ORDERS_LABELS, ORDERS_ROUTES } from "@/features/orders/constants";
import type { OrderListItem } from "@/features/orders/types";
import { formatOrderDate } from "@/features/orders/utils/order-display";
import { formatPrice } from "@/features/products/utils/format-price";
import { cn } from "@/lib/utils";

type OrderCardProps = {
  order: OrderListItem;
  className?: string;
};

function OrderCard({ order, className }: OrderCardProps) {
  return (
    <article
      data-slot="order-card"
      className={cn("h-full", className)}
      aria-labelledby={`order-card-title-${order.id}`}
    >
      <Card className="h-full gap-0 py-0">
        <CardHeader className="gap-3 px-4 pt-4 pb-2">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1">
              <p className="text-muted-foreground text-xs font-medium tracking-wide uppercase">
                {ORDERS_LABELS.orderNumber}
              </p>
              <CardTitle
                id={`order-card-title-${order.id}`}
                className="text-base"
              >
                {order.orderNumber}
              </CardTitle>
            </div>
            <OrderStatusBadge status={order.status} />
          </div>
          <p className="text-muted-foreground text-sm">
            {formatOrderDate(order.createdAt)}
          </p>
        </CardHeader>

        <CardContent className="px-4 pb-2">
          <div className="flex items-center gap-2" aria-label="Order preview items">
            {order.previewThumbnails.map((thumbnail, index) => (
              <div
                key={`${order.id}-preview-${index}`}
                className="relative size-10 overflow-hidden rounded-md border"
              >
                <Image
                  src={thumbnail}
                  alt=""
                  fill
                  sizes="40px"
                  className="object-cover"
                />
              </div>
            ))}
            {order.itemCount > order.previewThumbnails.length ? (
              <span className="text-muted-foreground text-xs">
                +{order.itemCount - order.previewThumbnails.length}
              </span>
            ) : null}
          </div>
        </CardContent>

        <CardFooter className="mt-auto flex items-center justify-between px-4 pb-4">
          <p className="text-sm font-semibold">
            {formatPrice(order.total, order.currency)}
          </p>
          <Link
            href={ORDERS_ROUTES.detail(order.id)}
            className="text-primary text-sm font-medium hover:underline"
          >
            {ORDERS_LABELS.viewOrder}
          </Link>
        </CardFooter>
      </Card>
    </article>
  );
}

export { OrderCard };
