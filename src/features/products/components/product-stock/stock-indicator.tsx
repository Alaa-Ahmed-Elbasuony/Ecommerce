import { cn } from "@/lib/utils";
import { getStockStatusLabel } from "@/features/products/utils/product-display";
import type { StockStatus } from "@/features/products/types";

type StockIndicatorProps = {
  stockStatus: StockStatus;
  stockQuantity: number;
  className?: string;
};

const STOCK_STATUS_STYLES: Record<StockStatus, string> = {
  in_stock: "text-emerald-600",
  low_stock: "text-amber-600",
  out_of_stock: "text-destructive",
  preorder: "text-blue-600",
};

function StockIndicator({
  stockStatus,
  stockQuantity,
  className,
}: StockIndicatorProps) {
  const label = getStockStatusLabel(stockStatus);
  const quantityLabel =
    stockStatus === "out_of_stock"
      ? "Currently unavailable"
      : `${stockQuantity} available`;

  return (
    <div
      data-slot="stock-indicator"
      className={cn("flex flex-col gap-0.5 text-sm", className)}
      role="status"
      aria-live="polite"
    >
      <span className={cn("font-medium", STOCK_STATUS_STYLES[stockStatus])}>
        {label}
      </span>
      <span className="text-muted-foreground">{quantityLabel}</span>
    </div>
  );
}

export { StockIndicator };
