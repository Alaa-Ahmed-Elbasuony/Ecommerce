import { shouldAllowIndexing } from "@/shared/seo/config";
import type { SeoIndexingPolicy } from "@/shared/seo/types";
import type { Metadata } from "next";

export function buildRobotsMeta(
  indexing: SeoIndexingPolicy = "index",
): NonNullable<Metadata["robots"]> {
  const allowIndexing = shouldAllowIndexing() && indexing === "index";

  return {
    index: allowIndexing,
    follow: allowIndexing,
    googleBot: {
      index: allowIndexing,
      follow: allowIndexing,
    },
  };
}

export function buildNoIndexRobotsMeta(): NonNullable<Metadata["robots"]> {
  return buildRobotsMeta("noindex");
}
