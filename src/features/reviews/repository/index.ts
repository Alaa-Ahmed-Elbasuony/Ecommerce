import { MockReviewRepository } from "@/features/reviews/repository/mock-review.repository";
import {
  HttpReviewRepository,
  type ReviewRepository,
} from "@/features/reviews/repository/review.repository";

export type ReviewDataSource = "mock" | "http";

function resolveReviewDataSource(): ReviewDataSource {
  const source = process.env.NEXT_PUBLIC_REVIEW_DATA_SOURCE;

  if (source === "http") {
    return "http";
  }

  return "mock";
}

export function createReviewRepository(): ReviewRepository {
  const dataSource = resolveReviewDataSource();

  if (dataSource === "http") {
    return new HttpReviewRepository();
  }

  return new MockReviewRepository();
}

export const reviewRepository = createReviewRepository();
