import type { MetadataRoute } from "next";

import { generateSitemapEntries } from "@/shared/seo/sitemap";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return generateSitemapEntries();
}
