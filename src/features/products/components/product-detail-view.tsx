import { Suspense, type ReactNode } from "react";

import { Separator } from "@/components/ui/separator";
import { Breadcrumbs } from "@/features/products/components/breadcrumbs/breadcrumbs";
import {
  ProductGalleryIsland,
  RecentlyViewedIsland,
} from "@/features/products/components/product-detail-interactive";
import { ProductDescription } from "@/features/products/components/product-description/product-description";
import { ProductInfo } from "@/features/products/components/product-info/product-info";
import { ProductSpecifications } from "@/features/products/components/product-specifications/product-specifications";
import { ProductGridSkeleton } from "@/features/products/components/product-grid-skeleton";
import { ReviewSkeleton } from "@/features/reviews/components/review-skeleton";
import type {
  Product,
  ProductBreadcrumbItem,
} from "@/features/products/types";

type ProductDetailViewProps = {
  product: Product;
  breadcrumbs: ProductBreadcrumbItem[];
  reviewsSlot: ReactNode;
  relatedSlot: ReactNode;
};

function ProductDetailView({
  product,
  breadcrumbs,
  reviewsSlot,
  relatedSlot,
}: ProductDetailViewProps) {
  return (
    <div data-slot="product-detail-view" className="flex flex-col gap-10">
      <Breadcrumbs items={breadcrumbs} />

      <div className="grid gap-10 lg:grid-cols-2 lg:gap-12">
        <ProductGalleryIsland product={product} />
        <ProductInfo product={product} />
      </div>

      <Separator />

      <div className="grid gap-10 lg:grid-cols-2 lg:gap-12">
        <ProductDescription description={product.description} />
        <ProductSpecifications specifications={product.specifications} />
      </div>

      <Suspense fallback={<ReviewSkeleton />}>{reviewsSlot}</Suspense>

      <Suspense fallback={<ProductGridSkeleton count={4} />}>
        {relatedSlot}
      </Suspense>

      <RecentlyViewedIsland product={product} />
    </div>
  );
}

export { ProductDetailView };
