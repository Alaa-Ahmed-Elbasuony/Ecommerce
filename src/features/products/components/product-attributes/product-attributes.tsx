import { cn } from "@/lib/utils";
import type { ProductAttribute } from "@/features/products/types";

type ProductAttributesProps = {
  attributes: ProductAttribute[];
  className?: string;
};

function ProductAttributes({ attributes, className }: ProductAttributesProps) {
  if (attributes.length === 0) {
    return null;
  }

  return (
    <dl
      data-slot="product-attributes"
      className={cn("grid gap-3 sm:grid-cols-2", className)}
    >
      {attributes.map((attribute) => (
        <div key={attribute.key} className="space-y-1">
          <dt className="text-muted-foreground text-xs font-medium tracking-wide uppercase">
            {attribute.label}
          </dt>
          <dd className="text-sm">{attribute.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export { ProductAttributes };
