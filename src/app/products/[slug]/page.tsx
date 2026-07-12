import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const revalidate = 60;

import { AppContainer } from "@/components/layout/app-container";
import {
  ProductReviewsSectionAsync,
  RelatedProductsSectionAsync,
} from "@/features/products/components/product-detail-async-sections";
import { ProductDetailView } from "@/features/products/components/product-detail-view";
import { buildProductBreadcrumbs } from "@/features/products/utils/product-breadcrumbs";
import {
  buildProductMetadata,
  buildProductNotFoundMetadata,
} from "@/features/products/utils/product-metadata";
import { ProductNotFoundError } from "@/features/products/utils/product-errors";
import {
  getCachedProductBySlug,
  getCachedReviewsPreview,
} from "@/shared/cache/cached-product.service";
import { JsonLdScript } from "@/shared/seo/components/json-ld-script";
import {
  buildBreadcrumbSchema,
  buildProductSchema,
} from "@/shared/seo/structured-data";

type ProductDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: ProductDetailPageProps): Promise<Metadata> {
  const { slug } = await params;

  try {
    const product = await getCachedProductBySlug(slug);
    return buildProductMetadata(product);
  } catch (error) {
    if (error instanceof ProductNotFoundError) {
      return buildProductNotFoundMetadata();
    }

    throw error;
  }
}

export default async function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  const { slug } = await params;

  let product;

  try {
    product = await getCachedProductBySlug(slug);
  } catch (error) {
    if (error instanceof ProductNotFoundError) {
      notFound();
    }

    throw error;
  }

  const breadcrumbs = buildProductBreadcrumbs(product);
  const reviewsPreview = await getCachedReviewsPreview(slug);

  return (
    <>
      <JsonLdScript
        id="product-jsonld"
        data={buildProductSchema({ product, reviewsPreview })}
      />
      <JsonLdScript
        id="breadcrumb-jsonld"
        data={buildBreadcrumbSchema(breadcrumbs)}
      />
      <AppContainer as="section" className="py-16">
        <ProductDetailView
          product={product}
          breadcrumbs={breadcrumbs}
          reviewsSlot={<ProductReviewsSectionAsync productId={product.id} />}
          relatedSlot={<RelatedProductsSectionAsync slug={slug} />}
        />
      </AppContainer>
    </>
  );
}
