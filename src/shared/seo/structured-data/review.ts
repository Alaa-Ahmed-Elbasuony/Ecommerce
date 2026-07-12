import type { JsonLdReview } from "@/shared/seo/types";

export function buildReviewSchema(input: {
  authorName: string;
  rating: number;
  title?: string;
  excerpt?: string;
  createdAt?: string;
}): JsonLdReview {
  return {
    "@context": "https://schema.org",
    "@type": "Review",
    author: {
      "@type": "Person",
      name: input.authorName,
    },
    reviewRating: {
      "@type": "Rating",
      ratingValue: String(input.rating),
      bestRating: "5",
    },
    name: input.title,
    reviewBody: input.excerpt,
    datePublished: input.createdAt,
  };
}
