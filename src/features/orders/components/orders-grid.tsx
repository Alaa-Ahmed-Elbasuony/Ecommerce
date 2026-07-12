import Link from "next/link";

import { OrderStatusBadge } from "@/features/orders/components/order-status-badge";
import { OrderCard } from "@/features/orders/components/order-card";
import { ORDERS_ROUTES } from "@/features/orders/constants";
import type { OrderListItem } from "@/features/orders/types";
import { formatOrderDate } from "@/features/orders/utils/order-display";
import { formatPrice } from "@/features/products/utils/format-price";
import { cn } from "@/lib/utils";

type OrdersGridProps = {
  orders: OrderListItem[];
  className?: string;
};

function OrdersGrid({ orders, className }: OrdersGridProps) {
  return (
    <ul
      data-slot="orders-grid"
      className={cn(
        "grid gap-4 sm:grid-cols-2 xl:grid-cols-3",
        className,
      )}
      aria-label="Orders"
    >
      {orders.map((order) => (
        <li key={order.id}>
          <OrderCard order={order} />
        </li>
      ))}
    </ul>
  );
}

type OrdersTableProps = {
  orders: OrderListItem[];
  className?: string;
};

function OrdersTable({ orders, className }: OrdersTableProps) {
  return (
    <div
      data-slot="orders-table"
      className={cn("overflow-x-auto rounded-xl border", className)}
    >
      <table className="w-full min-w-[720px] text-left text-sm">
        <caption className="sr-only">Order history</caption>
        <thead className="bg-muted/40 border-b">
          <tr>
            <th scope="col" className="px-4 py-3 font-medium">
              Order
            </th>
            <th scope="col" className="px-4 py-3 font-medium">
              Date
            </th>
            <th scope="col" className="px-4 py-3 font-medium">
              Status
            </th>
            <th scope="col" className="px-4 py-3 font-medium">
              Items
            </th>
            <th scope="col" className="px-4 py-3 font-medium">
              Total
            </th>
            <th scope="col" className="px-4 py-3 font-medium">
              <span className="sr-only">Actions</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id} className="border-b last:border-b-0">
              <td className="px-4 py-3 font-medium">{order.orderNumber}</td>
              <td className="text-muted-foreground px-4 py-3">
                {formatOrderDate(order.createdAt)}
              </td>
              <td className="px-4 py-3">
                <OrderStatusBadge status={order.status} />
              </td>
              <td className="text-muted-foreground px-4 py-3">
                {order.itemCount}
              </td>
              <td className="px-4 py-3 font-medium">
                {formatPrice(order.total, order.currency)}
              </td>
              <td className="px-4 py-3">
                <Link
                  href={ORDERS_ROUTES.detail(order.id)}
                  className="text-primary font-medium hover:underline"
                >
                  View
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export { OrdersGrid, OrdersTable };
