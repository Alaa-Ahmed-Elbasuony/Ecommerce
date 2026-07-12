import type { Metadata } from "next";

import { getSeoSiteConfig } from "@/shared/seo/config";
import type { MetadataBuildInput } from "@/shared/seo/types";
import { buildCanonicalUrl } from "@/shared/seo/utils/canonical";
import { buildOpenGraph } from "@/shared/seo/utils/open-graph";
import { buildRobotsMeta } from "@/shared/seo/utils/robots";
import { buildTwitterCard } from "@/shared/seo/utils/twitter-card";

export function createMetadata(input: MetadataBuildInput): Metadata {
  const site = getSeoSiteConfig();
  const canonicalUrl = buildCanonicalUrl({ path: input.path });
  const indexing = input.indexing ?? "index";

  return {
    title: input.title,
    description: input.description,
    keywords: input.keywords,
    applicationName: site.applicationName,
    authors: input.authors?.map((name) => ({ name })) ?? [
      { name: site.name, url: site.siteUrl },
    ],
    creator: site.name,
    publisher: site.name,
    category: input.category ?? "ecommerce",
    robots: buildRobotsMeta(indexing),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: buildOpenGraph({
      title: input.title,
      description: input.description,
      url: canonicalUrl,
      type: input.openGraphType ?? "website",
      images: input.images,
      publishedTime: input.publishedTime,
      modifiedTime: input.modifiedTime,
      authors: input.authors,
    }),
    twitter: buildTwitterCard({
      title: input.title,
      description: input.description,
      images: input.images?.map((image) => image.url),
    }),
    other: input.other,
  };
}
