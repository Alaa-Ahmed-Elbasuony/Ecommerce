import type { MetadataRoute } from "next";

import { getSeoSiteConfig, shouldAllowIndexing } from "@/shared/seo/config";
import { SEO_ROBOTS_DISALLOW_PATHS } from "@/shared/seo/constants";
import { buildAbsoluteUrl } from "@/shared/seo/utils/canonical";

export function generateRobotsConfig(): MetadataRoute.Robots {
  const site = getSeoSiteConfig();
  const sitemapUrl = buildAbsoluteUrl("/sitemap.xml");

  if (!shouldAllowIndexing()) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
      sitemap: sitemapUrl,
      host: site.siteUrl,
    };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [...SEO_ROBOTS_DISALLOW_PATHS],
    },
    sitemap: sitemapUrl,
    host: site.siteUrl,
  };
}
