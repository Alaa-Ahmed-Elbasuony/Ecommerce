import { getSeoSiteConfig } from "@/shared/seo/config";
import type { TwitterCardBuildInput } from "@/shared/seo/types";
import type { Metadata } from "next";

function formatTwitterHandle(handle: string | null): string | undefined {
  if (!handle) {
    return undefined;
  }

  return handle.startsWith("@") ? handle : `@${handle}`;
}

export function buildTwitterCard(
  input: TwitterCardBuildInput,
): NonNullable<Metadata["twitter"]> {
  const site = getSeoSiteConfig();
  const handle = formatTwitterHandle(site.twitterHandle);

  const images =
    input.images && input.images.length > 0
      ? input.images
      : site.defaultOgImage
        ? [site.defaultOgImage]
        : undefined;

  return {
    card: input.card ?? "summary_large_image",
    title: input.title,
    description: input.description,
    images,
    site: handle,
    creator: handle,
  };
}
