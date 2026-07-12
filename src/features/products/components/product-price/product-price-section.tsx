import { cn } from "@/lib/utils";
import { DiscountBadge } from "@/features/products/components/product-price/discount-badge";
import { ProductPrice } from "@/features/products/components/product-price";
import type { Product } from "@/features/products/types";
import { isProductOnSale } from "@/features/products/utils/product-display";

type ProductPriceSectionProps = {
  product: Product;
  className?: string;
};

function ProductPriceSection({ product, className }: ProductPriceSectionProps) {
  const onSale = isProductOnSale(product);

  return (
    <div
      data-slot="product-price-section"
      className={cn("flex flex-wrap items-center gap-3", className)}
    >
      <ProductPrice
        price={product.price}
        currency={product.currency}
        compareAtPrice={product.compareAtPrice}
        className="text-xl"
      />
      {onSale && product.discountPercentage !== null ? (
        <DiscountBadge discountPercentage={product.discountPercentage} />
      ) : null}
    </div>
  );
}

export { ProductPriceSection };
