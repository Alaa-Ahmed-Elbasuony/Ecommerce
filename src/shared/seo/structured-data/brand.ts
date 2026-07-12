import type { JsonLdBrand } from "@/shared/seo/types";

export function buildBrandSchema(name: string): JsonLdBrand {
  return {
    "@context": "https://schema.org",
    "@type": "Brand",
    name,
  };
}
