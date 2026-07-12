import type { MetadataRoute } from "next";

import { productService } from "@/features/products/services";
import { PRODUCT_ROUTES } from "@/features/products/constants";
import { getSeoSiteConfig } from "@/shared/seo/config";
import {
  SEO_SITEMAP_PRODUCT_PAGE_SIZE,
  SEO_STATIC_ROUTES,
} from "@/shared/seo/constants";
import { buildAbsoluteUrl } from "@/shared/seo/utils/canonical";

async function getProductSitemapEntries(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = [];
  let page = 1;
  let totalPages = 1;

  while (page <= totalPages) {
    const result = await productService.getProducts({
      page,
      limit: SEO_SITEMAP_PRODUCT_PAGE_SIZE,
    });

    for (const product of result.items) {
      entries.push({
        url: buildAbsoluteUrl(PRODUCT_ROUTES.detail(product.slug)),
        lastModified: new Date(product.createdAt),
        changeFrequency: "weekly",
        priority: 0.8,
      });
    }

    totalPages = result.totalPages;
    page += 1;
  }

  return entries;
}

async function getCategorySitemapEntries(): Promise<MetadataRoute.Sitemap> {
  const filters = await productService.getAvailableFilters();

  return filters.categories.map((category) => ({
    url: buildAbsoluteUrl(
      `${PRODUCT_ROUTES.list}?category=${encodeURIComponent(category.value)}`,
    ),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));
}

export async function generateSitemapEntries(): Promise<MetadataRoute.Sitemap> {
  getSeoSiteConfig();

  const staticEntries: MetadataRoute.Sitemap = SEO_STATIC_ROUTES.filter(
    (route) => route.includeInSitemap,
  ).map((route) => ({
    url: buildAbsoluteUrl(route.path),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const [productEntries, categoryEntries] = await Promise.all([
    getProductSitemapEntries(),
    getCategorySitemapEntries(),
  ]);

  return [...staticEntries, ...categoryEntries, ...productEntries];
}
