import { ProductPurchaseActions } from "@/features/cart/components/product-purchase-actions";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { ProductAttributes } from "@/features/products/components/product-attributes/product-attributes";
import { ProductPriceSection } from "@/features/products/components/product-price/product-price-section";
import { RatingSummary } from "@/features/products/components/product-info/rating-summary";
import { ProductTitle } from "@/features/products/components/product-info/product-title";
import { StockIndicator } from "@/features/products/components/product-stock/stock-indicator";
import type { Product } from "@/features/products/types";

type ProductInfoProps = {
  product: Product;
  className?: string;
};

function ProductInfo({ product, className }: ProductInfoProps) {
  return (
    <section
      data-slot="product-info"
      aria-label="Product information"
      className={cn("flex flex-col gap-6", className)}
    >
      <ProductTitle title={product.title} brand={product.brand} />

      <RatingSummary
        averageRating={product.averageRating}
        reviewCount={product.reviewCount}
      />

      <ProductPriceSection product={product} />

      <StockIndicator
        stockStatus={product.stockStatus}
        stockQuantity={product.stockQuantity}
      />

      <ProductPurchaseActions product={product} />

      <Separator />

      <div className="space-y-2 text-sm">
        <p>
          <span className="text-muted-foreground">SKU: </span>
          <span>{product.sku}</span>
        </p>
        <p>
          <span className="text-muted-foreground">Category: </span>
          <span>{product.category}</span>
        </p>
      </div>

      <ProductAttributes attributes={product.attributes} />
    </section>
  );
}

export { ProductInfo };
