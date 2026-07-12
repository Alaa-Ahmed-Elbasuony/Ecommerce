import type { Metadata } from "next";

import { getSeoSiteConfig } from "@/shared/seo/config";
import { buildOpenGraph } from "@/shared/seo/utils/open-graph";
import { buildRobotsMeta } from "@/shared/seo/utils/robots";
import { buildTwitterCard } from "@/shared/seo/utils/twitter-card";

export function createBaseMetadata(): Metadata {
  const site = getSeoSiteConfig();
  const canonicalUrl = site.siteUrl;

  return {
    metadataBase: new URL(site.siteUrl),
    title: {
      default: site.name,
      template: `%s | ${site.name}`,
    },
    description: site.description,
    applicationName: site.applicationName,
    authors: [{ name: site.name, url: site.siteUrl }],
    creator: site.name,
    publisher: site.name,
    category: "ecommerce",
    robots: buildRobotsMeta("index"),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: buildOpenGraph({
      title: site.name,
      description: site.description,
      url: canonicalUrl,
      type: "website",
    }),
    twitter: buildTwitterCard({
      title: site.name,
      description: site.description,
    }),
  };
}
