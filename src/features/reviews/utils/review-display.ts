import type { ReviewFormValues } from "@/features/reviews/schemas";
import type { Review } from "@/features/reviews/types";

export function mapReviewToFormValues(review: Review): ReviewFormValues {
  return {
    rating: review.rating,
    title: review.title,
    comment: review.comment,
  };
}

export function formatReviewDate(value: string): string {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(date);
}

export function getReviewInitials(userName: string): string {
  const parts = userName.trim().split(/\s+/).filter(Boolean);

  if (parts.length === 0) {
    return "?";
  }

  if (parts.length === 1) {
    return parts[0]!.slice(0, 2).toUpperCase();
  }

  return `${parts[0]!.charAt(0)}${parts[1]!.charAt(0)}`.toUpperCase();
}
