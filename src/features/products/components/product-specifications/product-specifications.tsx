import { cn } from "@/lib/utils";
import type { ProductSpecification } from "@/features/products/types";

type ProductSpecificationsProps = {
  specifications: ProductSpecification[];
  className?: string;
};

function ProductSpecifications({
  specifications,
  className,
}: ProductSpecificationsProps) {
  if (specifications.length === 0) {
    return null;
  }

  return (
    <section
      data-slot="product-specifications"
      aria-labelledby="product-specifications-heading"
      className={cn("space-y-4", className)}
    >
      <h2 id="product-specifications-heading" className="text-lg font-semibold">
        Specifications
      </h2>
      <dl className="divide-border divide-y rounded-xl border">
        {specifications.map((specification) => (
          <div
            key={specification.key}
            className="grid gap-1 px-4 py-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] sm:gap-4"
          >
            <dt className="text-muted-foreground text-sm font-medium capitalize">
              {specification.key.replace(/-/g, " ")}
            </dt>
            <dd className="text-sm">{specification.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export { ProductSpecifications };
