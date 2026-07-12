import { PRODUCT_ROUTES } from "@/features/products/constants";
import { getSeoSiteConfig } from "@/shared/seo/config";
import { SEO_PRODUCT_SEARCH_PARAM } from "@/shared/seo/constants";
import type { JsonLdSearchAction, JsonLdWebsite } from "@/shared/seo/types";
import { buildAbsoluteUrl } from "@/shared/seo/utils/canonical";

export function buildSearchActionSchema(): JsonLdSearchAction {
  const searchUrl = new URL(PRODUCT_ROUTES.list, getSeoSiteConfig().siteUrl);
  searchUrl.searchParams.set(SEO_PRODUCT_SEARCH_PARAM, "{search_term_string}");

  return {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: searchUrl.toString(),
    },
    "query-input": "required name=search_term_string",
  };
}

export function buildWebsiteSchema(): JsonLdWebsite {
  const site = getSeoSiteConfig();

  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: buildAbsoluteUrl("/"),
    potentialAction: buildSearchActionSchema(),
  };
}
