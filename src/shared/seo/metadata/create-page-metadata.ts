import type { Metadata } from "next";

import type { SeoPageMetadataInput } from "@/shared/seo/types";
import { createMetadata } from "@/shared/seo/metadata/create-metadata";

export function createPageMetadata(input: SeoPageMetadataInput): Metadata {
  return createMetadata({
    title: input.title,
    description: input.description,
    path: input.path,
    keywords: input.keywords,
    indexing: input.indexing,
    openGraphType: input.openGraphType,
    images: input.images,
    publishedTime: input.publishedTime,
    modifiedTime: input.modifiedTime,
    authors: input.authors,
    category: input.category,
    other: input.other,
  });
}
