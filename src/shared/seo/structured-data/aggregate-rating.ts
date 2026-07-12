import type { JsonLdAggregateRating } from "@/shared/seo/types";

export function buildAggregateRatingSchema(input: {
  ratingValue: number;
  reviewCount: number;
  bestRating?: number;
  worstRating?: number;
}): JsonLdAggregateRating {
  return {
    "@context": "https://schema.org",
    "@type": "AggregateRating",
    ratingValue: input.ratingValue.toFixed(1),
    reviewCount: String(input.reviewCount),
    bestRating: String(input.bestRating ?? 5),
    worstRating: String(input.worstRating ?? 1),
  };
}
