import "server-only";

import { cache } from "react";
import { unstable_cache } from "next/cache";

import {
  REVIEW_DEFAULT_LIMIT,
  REVIEW_DEFAULT_PAGE,
} from "@/features/reviews/constants";
import { reviewRepository } from "@/features/reviews/repository";

const REVIEW_REVALIDATE_SECONDS = 60;

export const getCachedProductReviews = cache((productId: string) =>
  unstable_cache(
    () =>
      reviewRepository.getReviews({
        productId,
        page: REVIEW_DEFAULT_PAGE,
        limit: REVIEW_DEFAULT_LIMIT,
      }),
    ["product-reviews", productId],
    {
      revalidate: REVIEW_REVALIDATE_SECONDS,
      tags: [`product-reviews:${productId}`],
    },
  )(),
);

export const getCachedRatingSummary = cache((productId: string) =>
  unstable_cache(
    () => reviewRepository.getRatingSummary(productId),
    ["product-rating-summary", productId],
    {
      revalidate: REVIEW_REVALIDATE_SECONDS,
      tags: [`product-reviews:${productId}`],
    },
  )(),
);
