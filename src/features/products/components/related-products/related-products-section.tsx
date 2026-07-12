import { SectionHeading } from "@/components/ui/section-heading";
import { ProductCard } from "@/features/products/components/product-card";
import {
  ProductGrid,
  ProductGridItem,
} from "@/features/products/components/product-grid";
import type { Product } from "@/features/products/types";
import { cn } from "@/lib/utils";

type RelatedProductsSectionProps = {
  products: Product[];
  className?: string;
};

function RelatedProductsSection({
  products,
  className,
}: RelatedProductsSectionProps) {
  if (products.length === 0) {
    return null;
  }

  return (
    <section
      data-slot="related-products"
      aria-label="Related products"
      className={cn("space-y-6", className)}
    >
      <SectionHeading
        as="h2"
        title="Related Products"
        description="More items from the same category."
      />

      <ProductGrid aria-label="Related products">
        {products.map((product) => (
          <ProductGridItem key={product.id}>
            <ProductCard product={product} />
          </ProductGridItem>
        ))}
      </ProductGrid>
    </section>
  );
}

export { RelatedProductsSection };
