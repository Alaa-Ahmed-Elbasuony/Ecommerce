import type { Product } from "@/features/products/types";
import type { ProductReviewsPreview } from "@/features/products/types";
import { PRODUCT_ROUTES } from "@/features/products/constants";
import { getSeoOrganizationConfig } from "@/shared/seo/config";
import { buildAggregateRatingSchema } from "@/shared/seo/structured-data/aggregate-rating";
import { buildBrandSchema } from "@/shared/seo/structured-data/brand";
import { buildOfferSchema } from "@/shared/seo/structured-data/offer";
import { buildReviewSchema } from "@/shared/seo/structured-data/review";
import type { JsonLdProduct } from "@/shared/seo/types";
import { buildAbsoluteUrl } from "@/shared/seo/utils/canonical";

function buildProductImages(product: Product): string[] {
  if (product.images.length > 0) {
    return product.images.map((image) => image.url);
  }

  return product.thumbnail ? [product.thumbnail] : [];
}

export function buildProductSchema(input: {
  product: Product;
  reviewsPreview?: ProductReviewsPreview;
}): JsonLdProduct {
  const { product, reviewsPreview } = input;
  const organization = getSeoOrganizationConfig();
  const description =
    product.shortDescription.trim() || product.description.slice(0, 500);
  const images = buildProductImages(product);

  const schema: JsonLdProduct = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description,
    sku: product.sku,
    url: buildAbsoluteUrl(PRODUCT_ROUTES.detail(product.slug)),
    brand: buildBrandSchema(product.brand),
    category: product.category,
    offers: buildOfferSchema({
      product,
      organizationName: organization.name,
    }),
  };

  if (images.length > 0) {
    schema.image = images.length === 1 ? images[0]! : images;
  }

  if (product.reviewCount > 0 && product.averageRating > 0) {
    schema.aggregateRating = buildAggregateRatingSchema({
      ratingValue: product.averageRating,
      reviewCount: product.reviewCount,
    });
  }

  if (reviewsPreview && reviewsPreview.items.length > 0) {
    schema.review = reviewsPreview.items.map((item) =>
      buildReviewSchema({
        authorName: item.authorName,
        rating: item.rating,
        title: item.title,
        excerpt: item.excerpt,
        createdAt: item.createdAt,
      }),
    );
  }

  return schema;
}
