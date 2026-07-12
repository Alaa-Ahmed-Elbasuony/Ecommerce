import { ORDERS_LABELS } from "@/features/orders/constants";
import type { OrderPaymentSummary } from "@/features/orders/types";
import { cn } from "@/lib/utils";

type PaymentSummaryCardProps = {
  payment: OrderPaymentSummary;
  className?: string;
};

function PaymentSummaryCard({ payment, className }: PaymentSummaryCardProps) {
  return (
    <section
      data-slot="payment-summary-card"
      className={cn(
        "border-border bg-card rounded-xl border p-4 text-sm",
        className,
      )}
      aria-label={ORDERS_LABELS.paymentSummary}
    >
      <h3 className="mb-2 font-semibold">{ORDERS_LABELS.paymentSummary}</h3>
      <dl className="space-y-2">
        <div className="flex items-center justify-between gap-4">
          <dt className="text-muted-foreground">Method</dt>
          <dd className="font-medium">{payment.methodLabel}</dd>
        </div>
        {payment.brand && payment.last4 ? (
          <div className="flex items-center justify-between gap-4">
            <dt className="text-muted-foreground">Card</dt>
            <dd className="font-medium">
              {payment.brand} ending in {payment.last4}
            </dd>
          </div>
        ) : null}
        <div className="flex items-center justify-between gap-4">
          <dt className="text-muted-foreground">Status</dt>
          <dd className="font-medium">{payment.displayStatus}</dd>
        </div>
      </dl>
    </section>
  );
}

export { PaymentSummaryCard };
