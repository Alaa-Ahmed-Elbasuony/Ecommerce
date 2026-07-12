"use client";

import dynamic from "next/dynamic";

import { GallerySkeleton } from "@/features/products/components/product-gallery/gallery-skeleton";
import { RecentlyViewedCarouselSkeleton } from "@/features/recently-viewed/components/recently-viewed-skeleton";
import { ReviewSkeleton } from "@/features/reviews/components/review-skeleton";
import type { Product } from "@/features/products/types";
import { mapProductToRecentlyViewedTrackInput } from "@/features/recently-viewed/utils";
import type { RatingSummary, ReviewListResult } from "@/features/reviews/types";

const ProductGallery = dynamic(
  () =>
    import("@/features/products/components/product-gallery/product-gallery").then(
      (module) => module.ProductGallery,
    ),
  {
    loading: () => <GallerySkeleton />,
  },
);

const ReviewsSection = dynamic(
  () =>
    import("@/features/reviews/components/reviews-section").then(
      (module) => module.ReviewsSection,
    ),
  {
    loading: () => <ReviewSkeleton />,
  },
);

const RecentlyViewedSection = dynamic(
  () =>
    import("@/features/recently-viewed/components/recently-viewed-section").then(
      (module) => module.RecentlyViewedSection,
    ),
  {
    loading: () => <RecentlyViewedCarouselSkeleton />,
  },
);

const RecentlyViewedTracker = dynamic(
  () =>
    import("@/features/recently-viewed/components/recently-viewed-tracker").then(
      (module) => module.RecentlyViewedTracker,
    ),
  { ssr: false },
);

type ProductGalleryIslandProps = {
  product: Product;
};

function ProductGalleryIsland({ product }: ProductGalleryIslandProps) {
  return <ProductGallery product={product} />;
}

type ProductReviewsIslandProps = {
  productId: string;
  page: number;
  limit: number;
  initialReviews: ReviewListResult;
  initialRatingSummary: RatingSummary;
};

function ProductReviewsIsland({
  productId,
  page,
  limit,
  initialReviews,
  initialRatingSummary,
}: ProductReviewsIslandProps) {
  return (
    <ReviewsSection
      productId={productId}
      page={page}
      limit={limit}
      initialReviews={initialReviews}
      initialRatingSummary={initialRatingSummary}
    />
  );
}

type RecentlyViewedIslandProps = {
  product: Product;
};

function RecentlyViewedIsland({ product }: RecentlyViewedIslandProps) {
  return (
    <>
      <RecentlyViewedTracker
        product={mapProductToRecentlyViewedTrackInput(product)}
      />
      <RecentlyViewedSection excludeProductId={product.id} />
    </>
  );
}

export {
  ProductGalleryIsland,
  ProductReviewsIsland,
  RecentlyViewedIsland,
};
