import { EmptyOrdersState } from "@/features/orders/components/empty-orders-state";
import { OrderPagination } from "@/features/orders/components/order-pagination";
import { OrdersGrid } from "@/features/orders/components/orders-grid";
import { OrdersTable } from "@/features/orders/components/orders-grid";
import { ORDERS_LABELS } from "@/features/orders/constants";
import type { OrderListParams, OrderListResult } from "@/features/orders/types";

type OrdersListProps = {
  params: OrderListParams;
  results: OrderListResult;
  variant?: "grid" | "table";
};

function OrdersList({
  params,
  results,
  variant = "grid",
}: OrdersListProps) {
  if (results.items.length === 0) {
    return <EmptyOrdersState />;
  }

  const start = (results.page - 1) * results.limit + 1;
  const end = Math.min(results.page * results.limit, results.totalItems);

  return (
    <div className="flex flex-col gap-8">
      <p className="text-muted-foreground text-sm" aria-live="polite">
        {ORDERS_LABELS.showingResults} {start}–{end} of {results.totalItems}
      </p>

      {variant === "table" ? (
        <OrdersTable orders={results.items} />
      ) : (
        <OrdersGrid orders={results.items} />
      )}

      <OrderPagination
        params={params}
        currentPage={results.page}
        totalPages={results.totalPages}
      />
    </div>
  );
}

export { OrdersList };
