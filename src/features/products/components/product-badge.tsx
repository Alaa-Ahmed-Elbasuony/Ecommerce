import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import {
  getStockStatusLabel,
  isProductOnSale,
  isProductOutOfStock,
} from "@/features/products/utils/product-display";
import type { Product } from "@/features/products/types";

type ProductBadgeProps = {
  product: Product;
  className?: string;
};

function ProductBadge({ product, className }: ProductBadgeProps) {
  if (isProductOutOfStock(product)) {
    return (
      <Badge
        data-slot="product-badge"
        variant="destructive"
        className={cn("absolute top-3 left-3 z-10", className)}
      >
        {getStockStatusLabel(product.stockStatus)}
      </Badge>
    );
  }

  if (isProductOnSale(product) && product.discountPercentage !== null) {
    return (
      <Badge
        data-slot="product-badge"
        variant="success"
        className={cn("absolute top-3 left-3 z-10", className)}
      >
        {product.discountPercentage}% off
      </Badge>
    );
  }

  if (product.stockStatus === "low_stock") {
    return (
      <Badge
        data-slot="product-badge"
        variant="warning"
        className={cn("absolute top-3 left-3 z-10", className)}
      >
        {getStockStatusLabel(product.stockStatus)}
      </Badge>
    );
  }

  if (product.stockStatus === "preorder") {
    return (
      <Badge
        data-slot="product-badge"
        variant="secondary"
        className={cn("absolute top-3 left-3 z-10", className)}
      >
        {getStockStatusLabel(product.stockStatus)}
      </Badge>
    );
  }

  return null;
}

export { ProductBadge };
