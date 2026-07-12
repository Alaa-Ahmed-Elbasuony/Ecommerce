import {
  ORDER_STATUS_LABELS,
} from "@/features/orders/constants";
import type {
  Order,
  OrderListItem,
  OrderStatus,
  OrderTimelineEvent,
} from "@/features/orders/types";

const ACTIVE_TIMELINE_STATUSES: OrderStatus[] = [
  "pending",
  "confirmed",
  "processing",
  "shipped",
  "delivered",
];

const TIMELINE_DESCRIPTIONS: Record<OrderStatus, string> = {
  pending: "Your order has been received and is awaiting confirmation.",
  confirmed: "Payment verified and your order is confirmed.",
  processing: "Items are being prepared for shipment.",
  shipped: "Your package is on the way to the delivery address.",
  delivered: "Your order has been delivered successfully.",
  cancelled: "This order was cancelled.",
  returned: "Items from this order were returned.",
};

export function getOrderStatusLabel(status: OrderStatus): string {
  return ORDER_STATUS_LABELS[status];
}

export function formatOrderDate(isoDate: string): string {
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(isoDate));
}

export function buildOrderTimeline(
  status: OrderStatus,
  createdAt: string,
  updatedAt: string,
): OrderTimelineEvent[] {
  if (status === "cancelled") {
    return [
      {
        status: "pending",
        label: ORDER_STATUS_LABELS.pending,
        description: TIMELINE_DESCRIPTIONS.pending,
        occurredAt: createdAt,
        isComplete: true,
        isCurrent: false,
      },
      {
        status: "cancelled",
        label: ORDER_STATUS_LABELS.cancelled,
        description: TIMELINE_DESCRIPTIONS.cancelled,
        occurredAt: updatedAt,
        isComplete: true,
        isCurrent: true,
      },
    ];
  }

  if (status === "returned") {
    return [
      ...buildOrderTimeline("delivered", createdAt, updatedAt).map((event) => ({
        ...event,
        isCurrent: false,
      })),
      {
        status: "returned",
        label: ORDER_STATUS_LABELS.returned,
        description: TIMELINE_DESCRIPTIONS.returned,
        occurredAt: updatedAt,
        isComplete: true,
        isCurrent: true,
      },
    ];
  }

  const currentIndex = ACTIVE_TIMELINE_STATUSES.indexOf(status);
  const resolvedIndex = currentIndex === -1 ? 0 : currentIndex;

  return ACTIVE_TIMELINE_STATUSES.map((timelineStatus, index) => {
    const isComplete = index <= resolvedIndex;
    const isCurrent = index === resolvedIndex;

    return {
      status: timelineStatus,
      label: ORDER_STATUS_LABELS[timelineStatus],
      description: TIMELINE_DESCRIPTIONS[timelineStatus],
      occurredAt: isComplete
        ? index === 0
          ? createdAt
          : isCurrent
            ? updatedAt
            : null
        : null,
      isComplete,
      isCurrent,
    };
  });
}

export function mapOrderToListItem(order: Order): OrderListItem {
  return {
    id: order.id,
    orderNumber: order.orderNumber,
    status: order.status,
    createdAt: order.createdAt,
    updatedAt: order.updatedAt,
    currency: order.currency,
    total: order.total,
    itemCount: order.summary.itemCount,
    previewThumbnails: order.items
      .slice(0, 3)
      .map((item) => item.thumbnail),
  };
}

export function calculateOrderListTotalPages(
  totalItems: number,
  limit: number,
): number {
  if (totalItems === 0) {
    return 0;
  }

  return Math.ceil(totalItems / limit);
}
