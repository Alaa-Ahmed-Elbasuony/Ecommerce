import { getSeoSiteConfig } from "@/shared/seo/config";
import type { JsonLdCollectionPage } from "@/shared/seo/types";
import { buildAbsoluteUrl } from "@/shared/seo/utils/canonical";

type CollectionPageItem = {
  name: string;
  url: string;
};

type BuildCollectionPageSchemaInput = {
  name: string;
  description: string;
  path: string;
  items: CollectionPageItem[];
};

export function buildCollectionPageSchema(
  input: BuildCollectionPageSchemaInput,
): JsonLdCollectionPage {
  const site = getSeoSiteConfig();

  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: input.name,
    description: input.description,
    url: buildAbsoluteUrl(input.path),
    isPartOf: {
      "@type": "WebSite",
      name: site.name,
      url: site.siteUrl,
    },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: input.items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        url: buildAbsoluteUrl(item.url),
      })),
    },
  };
}
