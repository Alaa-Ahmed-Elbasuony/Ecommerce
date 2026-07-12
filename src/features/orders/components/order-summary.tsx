import { OrderTotals } from "@/features/orders/components/order-totals";
import { ORDERS_LABELS } from "@/features/orders/constants";
import type { Order } from "@/features/orders/types";
import { cn } from "@/lib/utils";

type OrderSummaryProps = {
  order: Order;
  className?: string;
};

function OrderSummary({ order, className }: OrderSummaryProps) {
  return (
    <aside
      data-slot="order-summary"
      className={cn(
        "border-border bg-card space-y-4 rounded-xl border p-4",
        className,
      )}
      aria-label={ORDERS_LABELS.orderTotals}
    >
      <h2 className="text-lg font-semibold">{ORDERS_LABELS.orderTotals}</h2>
      <p className="text-muted-foreground text-sm">
        {ORDERS_LABELS.itemCount}: {order.summary.itemCount}
      </p>
      <OrderTotals summary={order.summary} />
    </aside>
  );
}

export { OrderSummary };
