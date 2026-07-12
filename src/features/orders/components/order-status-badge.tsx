import { Badge } from "@/components/ui/badge";
import {
  ORDER_STATUS_BADGE_VARIANTS,
  ORDER_STATUS_LABELS,
} from "@/features/orders/constants";
import type { OrderStatus } from "@/features/orders/types";
import { cn } from "@/lib/utils";

type OrderStatusBadgeProps = {
  status: OrderStatus;
  className?: string;
};

function OrderStatusBadge({ status, className }: OrderStatusBadgeProps) {
  const variant = ORDER_STATUS_BADGE_VARIANTS[status];

  return (
    <Badge
      variant={variant}
      className={cn(className)}
      aria-label={`${ORDER_STATUS_LABELS[status]} order status`}
    >
      {ORDER_STATUS_LABELS[status]}
    </Badge>
  );
}

export { OrderStatusBadge };
