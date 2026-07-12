import { OrderStatusBadge } from "@/features/orders/components/order-status-badge";
import { ORDERS_LABELS } from "@/features/orders/constants";
import type { Order } from "@/features/orders/types";
import { formatOrderDate } from "@/features/orders/utils/order-display";
import { cn } from "@/lib/utils";

type OrderDetailsHeaderProps = {
  order: Order;
  className?: string;
};

function OrderDetailsHeader({ order, className }: OrderDetailsHeaderProps) {
  return (
    <header
      data-slot="order-details-header"
      className={cn("space-y-3", className)}
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-2">
          <p className="text-muted-foreground text-sm font-medium tracking-wide uppercase">
            {ORDERS_LABELS.orderNumber}
          </p>
          <h1 className="text-2xl font-semibold tracking-tight">
            {order.orderNumber}
          </h1>
          <p className="text-muted-foreground text-sm">
            {ORDERS_LABELS.orderDate}:{" "}
            <time dateTime={order.createdAt}>
              {formatOrderDate(order.createdAt)}
            </time>
          </p>
        </div>
        <OrderStatusBadge status={order.status} />
      </div>
    </header>
  );
}

export { OrderDetailsHeader };
