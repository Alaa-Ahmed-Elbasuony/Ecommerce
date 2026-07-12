import type { Metadata } from "next";

import { PRODUCT_ROUTES } from "@/features/products/constants";
import { getSeoSiteConfig } from "@/shared/seo/config";
import { createMetadata } from "@/shared/seo/metadata/create-metadata";
import type { SeoCategoryMetadataInput } from "@/shared/seo/types";
import {
  buildProductsListingCanonicalUrl,
  buildProductsListingDescription,
  buildProductsListingTitle,
  shouldNoIndexProductsListing,
} from "@/shared/seo/utils/search-canonical";

export function createCategoryMetadata(
  input: SeoCategoryMetadataInput,
): Metadata {
  const site = getSeoSiteConfig();
  const { params } = input;
  const title = buildProductsListingTitle(params);
  const description = buildProductsListingDescription(params, site.name);
  const canonicalUrl = buildProductsListingCanonicalUrl(params);
  const indexing = shouldNoIndexProductsListing(params) ? "noindex" : "index";

  const keywords: string[] = [];

  if (params.category) {
    keywords.push(params.category);
  }

  if (params.brand) {
    keywords.push(params.brand);
  }

  if (params.q) {
    keywords.push(params.q);
  }

  const metadata = createMetadata({
    title,
    description,
    path: PRODUCT_ROUTES.list,
    keywords: keywords.length > 0 ? keywords : undefined,
    indexing,
    category: params.category ?? "ecommerce",
  });

  return {
    ...metadata,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: metadata.openGraph
      ? {
          ...metadata.openGraph,
          url: canonicalUrl,
        }
      : undefined,
  };
}
