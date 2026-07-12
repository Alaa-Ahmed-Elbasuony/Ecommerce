import { cn } from "@/lib/utils";
import { formatPrice } from "@/features/products/utils/format-price";
import type { CurrencyCode } from "@/features/products/types";

type ProductPriceProps = {
  price: number;
  currency: CurrencyCode;
  compareAtPrice?: number | null;
  className?: string;
};

function ProductPrice({
  price,
  currency,
  compareAtPrice,
  className,
}: ProductPriceProps) {
  const hasCompareAtPrice =
    compareAtPrice !== null &&
    compareAtPrice !== undefined &&
    compareAtPrice > price;

  return (
    <div
      data-slot="product-price"
      className={cn("flex flex-wrap items-baseline gap-2", className)}
    >
      <span className="text-foreground text-base font-semibold" aria-label={`Price: ${formatPrice(price, currency)}`}>
        {formatPrice(price, currency)}
      </span>
      {hasCompareAtPrice ? (
        <span
          className="text-muted-foreground text-sm line-through"
          aria-label={`Original price: ${formatPrice(compareAtPrice, currency)}`}
        >
          {formatPrice(compareAtPrice, currency)}
        </span>
      ) : null}
    </div>
  );
}

export { ProductPrice };
