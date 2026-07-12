import { AppContainer } from "@/components/layout/app-container";
import { ProductDetailsSkeleton } from "@/features/products/components/product-details-skeleton";

export default function ProductDetailLoading() {
  return (
    <AppContainer as="section" className="py-16">
      <ProductDetailsSkeleton />
    </AppContainer>
  );
}
