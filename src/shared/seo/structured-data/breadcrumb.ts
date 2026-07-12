import type { ProductBreadcrumbItem } from "@/features/products/types";
import type { JsonLdBreadcrumbList } from "@/shared/seo/types";
import { buildAbsoluteUrl } from "@/shared/seo/utils/canonical";

export function buildBreadcrumbSchema(
  items: ProductBreadcrumbItem[],
): JsonLdBreadcrumbList {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      ...(item.href ? { item: buildAbsoluteUrl(item.href) } : {}),
    })),
  };
}
