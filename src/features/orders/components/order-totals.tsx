import { ORDERS_LABELS } from "@/features/orders/constants";
import type { OrderTotalsSummary } from "@/features/orders/types";
import { formatPrice } from "@/features/products/utils/format-price";
import { cn } from "@/lib/utils";

type OrderTotalsProps = {
  summary: OrderTotalsSummary;
  className?: string;
};

function OrderTotals({ summary, className }: OrderTotalsProps) {
  const rows = [
    { label: ORDERS_LABELS.subtotal, value: summary.subtotal },
    ...(summary.discount > 0
      ? [{ label: ORDERS_LABELS.discount, value: -summary.discount }]
      : []),
    { label: ORDERS_LABELS.shipping, value: summary.shipping },
    { label: ORDERS_LABELS.tax, value: summary.tax },
  ];

  return (
    <dl
      data-slot="order-totals"
      className={cn("space-y-2 text-sm", className)}
      aria-label={ORDERS_LABELS.orderTotals}
    >
      {rows.map((row) => (
        <div key={row.label} className="flex items-center justify-between gap-4">
          <dt className="text-muted-foreground">{row.label}</dt>
          <dd className="font-medium">
            {formatPrice(Math.abs(row.value), summary.currency)}
          </dd>
        </div>
      ))}
      <div className="border-border flex items-center justify-between gap-4 border-t pt-3 text-base font-semibold">
        <dt>{ORDERS_LABELS.total}</dt>
        <dd>{formatPrice(summary.total, summary.currency)}</dd>
      </div>
    </dl>
  );
}

export { OrderTotals };
