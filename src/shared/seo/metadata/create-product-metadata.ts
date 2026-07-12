import type { Metadata } from "next";

import { PRODUCT_ROUTES } from "@/features/products/constants";
import type { Product } from "@/features/products/types";
import { getSeoSiteConfig } from "@/shared/seo/config";
import { createMetadata } from "@/shared/seo/metadata/create-metadata";
import type { SeoProductMetadataInput } from "@/shared/seo/types";

function buildProductDescription(product: Product): string {
  return (
    product.shortDescription.trim() || product.description.slice(0, 160)
  );
}

function buildProductKeywords(product: Product): string[] {
  return [product.brand, product.category, ...product.tags].filter(
    (keyword) => keyword.length > 0,
  );
}

function buildProductImages(product: Product) {
  if (product.images.length > 0) {
    return product.images.map((image) => ({
      url: image.url,
      alt: image.alt,
      width: image.width,
      height: image.height,
    }));
  }

  if (product.thumbnail) {
    return [{ url: product.thumbnail, alt: product.title }];
  }

  return undefined;
}

export function createProductMetadata(
  input: SeoProductMetadataInput,
): Metadata {
  const site = getSeoSiteConfig();
  const { product } = input;
  const description = buildProductDescription(product);
  const path = PRODUCT_ROUTES.detail(product.slug);
  const images = buildProductImages(product);
  const keywords = buildProductKeywords(product);

  return createMetadata({
    title: product.title,
    description,
    path,
    keywords,
    indexing: "index",
    openGraphType: "article",
    images,
    publishedTime: product.createdAt,
    modifiedTime: product.createdAt,
    authors: [site.name],
    category: product.category,
    other: {
      "product:brand": product.brand,
      "product:sku": product.sku,
      "product:price:amount": String(product.price),
      "product:price:currency": product.currency,
    },
  });
}

export function createProductNotFoundMetadata(): Metadata {
  const site = getSeoSiteConfig();

  return createMetadata({
    title: "Product Not Found",
    description: `The requested product could not be found on ${site.name}.`,
    path: PRODUCT_ROUTES.list,
    indexing: "noindex",
  });
}

export function createProductMetadataFromDomain(product: Product): Metadata {
  return createProductMetadata({ product });
}
