import { getSeoSiteConfig } from "@/shared/seo/config";
import type { OpenGraphBuildInput } from "@/shared/seo/types";
import type { Metadata } from "next";

function resolveImages(
  images: OpenGraphBuildInput["images"],
): NonNullable<Metadata["openGraph"]>["images"] {
  const site = getSeoSiteConfig();

  if (images && images.length > 0) {
    return images.map((image) => ({
      url: image.url,
      alt: image.alt,
      width: image.width,
      height: image.height,
    }));
  }

  if (site.defaultOgImage) {
    return [
      {
        url: site.defaultOgImage,
        alt: site.name,
      },
    ];
  }

  return undefined;
}

export function buildOpenGraph(
  input: OpenGraphBuildInput,
): NonNullable<Metadata["openGraph"]> {
  const site = getSeoSiteConfig();

  return {
    type: input.type ?? "website",
    locale: site.locale,
    siteName: site.name,
    title: input.title,
    description: input.description,
    url: input.url,
    images: resolveImages(input.images),
    publishedTime: input.publishedTime,
    modifiedTime: input.modifiedTime,
    authors: input.authors,
  };
}
