import { ORDERS_LABELS } from "@/features/orders/constants";
import type { OrderTimelineEvent } from "@/features/orders/types";
import { formatOrderDate } from "@/features/orders/utils/order-display";
import { cn } from "@/lib/utils";

type OrderTimelineProps = {
  events: OrderTimelineEvent[];
  className?: string;
};

function OrderTimeline({ events, className }: OrderTimelineProps) {
  return (
    <section
      data-slot="order-timeline"
      className={cn("space-y-4", className)}
      aria-labelledby="order-timeline-heading"
    >
      <h2 id="order-timeline-heading" className="text-lg font-semibold">
        {ORDERS_LABELS.orderTimeline}
      </h2>
      <ol className="relative space-y-6 border-l pl-6" aria-label={ORDERS_LABELS.orderTimeline}>
        {events.map((event) => (
          <li key={event.status} className="relative">
            <span
              aria-hidden
              className={cn(
                "absolute top-1 -left-[1.9rem] size-3 rounded-full border-2",
                event.isComplete
                  ? "bg-primary border-primary"
                  : "bg-background border-muted-foreground/40",
                event.isCurrent && "ring-primary/30 ring-2",
              )}
            />
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <p className="font-medium">{event.label}</p>
                {event.isCurrent ? (
                  <span className="text-primary text-xs font-medium">
                    Current
                  </span>
                ) : null}
              </div>
              <p className="text-muted-foreground text-sm">
                {event.description}
              </p>
              {event.occurredAt ? (
                <p className="text-muted-foreground text-xs">
                  <time dateTime={event.occurredAt}>
                    {formatOrderDate(event.occurredAt)}
                  </time>
                </p>
              ) : (
                <p className="text-muted-foreground text-xs">Pending</p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export { OrderTimeline };
