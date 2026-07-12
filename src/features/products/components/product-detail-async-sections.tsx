import { ProductReviewsIsland } from "@/features/products/components/product-detail-interactive";
import { RelatedProductsSection } from "@/features/products/components/related-products/related-products-section";
import {
  REVIEW_DEFAULT_LIMIT,
  REVIEW_DEFAULT_PAGE,
} from "@/features/reviews/constants";
import {
  getCachedProductReviews,
  getCachedRatingSummary,
} from "@/features/reviews/server/review-queries";
import { getCachedRelatedProducts } from "@/shared/cache/cached-product.service";

type ProductReviewsSectionAsyncProps = {
  productId: string;
};

export async function ProductReviewsSectionAsync({
  productId,
}: ProductReviewsSectionAsyncProps) {
  const [initialReviews, initialRatingSummary] = await Promise.all([
    getCachedProductReviews(productId),
    getCachedRatingSummary(productId),
  ]);

  return (
    <ProductReviewsIsland
      productId={productId}
      page={REVIEW_DEFAULT_PAGE}
      limit={REVIEW_DEFAULT_LIMIT}
      initialReviews={initialReviews}
      initialRatingSummary={initialRatingSummary}
    />
  );
}

type RelatedProductsSectionAsyncProps = {
  slug: string;
};

export async function RelatedProductsSectionAsync({
  slug,
}: RelatedProductsSectionAsyncProps) {
  const relatedProducts = await getCachedRelatedProducts(slug);

  return <RelatedProductsSection products={relatedProducts} />;
}
