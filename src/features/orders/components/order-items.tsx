import { OrderItem } from "@/features/orders/components/order-item";
import { ORDERS_LABELS } from "@/features/orders/constants";
import type { Order } from "@/features/orders/types";
import { cn } from "@/lib/utils";

type OrderItemsProps = {
  order: Order;
  className?: string;
};

function OrderItems({ order, className }: OrderItemsProps) {
  return (
    <section
      data-slot="order-items"
      className={cn("space-y-4", className)}
      aria-labelledby="order-items-heading"
    >
      <h2 id="order-items-heading" className="text-lg font-semibold">
        {ORDERS_LABELS.orderItems}
      </h2>
      <ul className="space-y-3" aria-label={ORDERS_LABELS.orderItems}>
        {order.items.map((item) => (
          <li key={`${order.id}-${item.productId}-${item.sku}`}>
            <OrderItem item={item} currency={order.currency} />
          </li>
        ))}
      </ul>
    </section>
  );
}

export { OrderItems };
