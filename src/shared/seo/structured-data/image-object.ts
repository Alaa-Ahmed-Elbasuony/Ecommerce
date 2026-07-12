import type { JsonLdImageObject } from "@/shared/seo/types";

export function buildImageObjectSchema(input: {
  url: string;
  name?: string;
  width?: number;
  height?: number;
}): JsonLdImageObject {
  return {
    "@context": "https://schema.org",
    "@type": "ImageObject",
    url: input.url,
    name: input.name,
    width: input.width,
    height: input.height,
  };
}
