"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  REVIEWS_MUTATION_KEYS,
  REVIEWS_QUERY_KEYS,
  REVIEW_QUERY_RETRY_COUNT,
  REVIEW_QUERY_STALE_TIME_MS,
} from "@/features/reviews/constants";
import { reviewService } from "@/features/reviews/services";
import type {
  CreateReviewRequest,
  RatingSummary,
  ReviewMutationContext,
  ReviewListResult,
  UpdateReviewRequest,
} from "@/features/reviews/types";
import {
  applyReviewToSummary,
  cancelReviewQueries,
  createOptimisticReview,
  createReviewListWithAdded,
  createReviewListWithRemoved,
  createReviewListWithUpdated,
  getRatingSummarySnapshot,
  getReviewsSnapshot,
  mergeReviewUpdate,
  setRatingSummarySnapshot,
  setReviewsSnapshot,
} from "@/features/reviews/utils";
import { AUTH_QUERY_KEYS } from "@/features/auth/constants";
import type { AuthUser } from "@/features/auth/types";
import { isUnauthorizedError } from "@/shared/api/errors";

type UseReviewsOptions = {
  productId: string;
  page: number;
  limit: number;
  enabled?: boolean;
  initialData?: ReviewListResult;
};

function getOptimisticReviewUser(
  queryClient: ReturnType<typeof useQueryClient>,
): { id: string; name: string; avatar: string | null } {
  const user = queryClient.getQueryData<AuthUser>(AUTH_QUERY_KEYS.currentUser());

  return {
    id: user?.id ?? "current-user",
    name: user?.name ?? "You",
    avatar: null,
  };
}

async function prepareReviewOptimisticUpdate(
  queryClient: ReturnType<typeof useQueryClient>,
  productId: string,
  page: number,
  limit: number,
): Promise<ReviewMutationContext> {
  await cancelReviewQueries(queryClient);

  return {
    previousReviews: getReviewsSnapshot(queryClient, productId, page, limit),
    previousSummary: getRatingSummarySnapshot(queryClient, productId),
    productId,
    page,
    limit,
  };
}

function shouldRetryQuery(failureCount: number, error: unknown): boolean {
  if (isUnauthorizedError(error)) {
    return false;
  }

  return failureCount < REVIEW_QUERY_RETRY_COUNT;
}

export function useReviews({
  productId,
  page,
  limit,
  enabled = true,
  initialData,
}: UseReviewsOptions) {
  return useQuery({
    queryKey: REVIEWS_QUERY_KEYS.list(productId, page, limit),
    queryFn: () => reviewService.getReviews({ productId, page, limit }),
    enabled: enabled && Boolean(productId),
    staleTime: REVIEW_QUERY_STALE_TIME_MS,
    retry: shouldRetryQuery,
    initialData,
    initialDataUpdatedAt: initialData ? Date.now() : undefined,
  });
}

export function useRatingSummary(
  productId: string,
  enabled = true,
  initialData?: RatingSummary,
) {
  return useQuery({
    queryKey: REVIEWS_QUERY_KEYS.summary(productId),
    queryFn: () => reviewService.getRatingSummary(productId),
    enabled: enabled && Boolean(productId),
    staleTime: REVIEW_QUERY_STALE_TIME_MS,
    retry: shouldRetryQuery,
    initialData,
    initialDataUpdatedAt: initialData ? Date.now() : undefined,
  });
}

export function useCreateReview(productId: string, page: number, limit: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: REVIEWS_MUTATION_KEYS.create(productId),
    mutationFn: (input: CreateReviewRequest) =>
      reviewService.createReview(input),
    onMutate: async (input) => {
      const context = await prepareReviewOptimisticUpdate(
        queryClient,
        productId,
        page,
        limit,
      );
      const optimisticId = `temp-${crypto.randomUUID()}`;
      const optimisticReview = createOptimisticReview(
        input,
        optimisticId,
        getOptimisticReviewUser(queryClient),
      );

      setReviewsSnapshot(
        queryClient,
        productId,
        page,
        limit,
        createReviewListWithAdded(context.previousReviews, optimisticReview),
      );
      setRatingSummarySnapshot(
        queryClient,
        productId,
        applyReviewToSummary(
          context.previousSummary,
          optimisticReview,
          "create",
        ),
      );

      return context;
    },
    onError: (_error, _variables, context) => {
      if (!context) {
        return;
      }

      setReviewsSnapshot(
        queryClient,
        context.productId,
        context.page,
        context.limit,
        context.previousReviews,
      );
      setRatingSummarySnapshot(
        queryClient,
        context.productId,
        context.previousSummary,
      );
    },
    onSuccess: (review, _variables, context) => {
      if (!context) {
        return;
      }

      const current = getReviewsSnapshot(
        queryClient,
        context.productId,
        context.page,
        context.limit,
      );
      const withoutTemp =
        current?.items.filter((item) => !item.id.startsWith("temp-")) ?? [];
      const nextList = createReviewListWithAdded(
        current
          ? { ...current, items: withoutTemp, totalItems: withoutTemp.length }
          : undefined,
        review,
      );

      setReviewsSnapshot(
        queryClient,
        context.productId,
        context.page,
        context.limit,
        nextList,
      );
      setRatingSummarySnapshot(
        queryClient,
        context.productId,
        applyReviewToSummary(context.previousSummary, review, "create"),
      );
    },
    onSettled: (_data, error, _variables, context) => {
      if (error && context) {
        void queryClient.invalidateQueries({
          queryKey: REVIEWS_QUERY_KEYS.list(
            context.productId,
            context.page,
            context.limit,
          ),
        });
        void queryClient.invalidateQueries({
          queryKey: REVIEWS_QUERY_KEYS.summary(context.productId),
        });
      }
    },
  });
}

export function useUpdateReview(productId: string, page: number, limit: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: REVIEWS_MUTATION_KEYS.update("review"),
    mutationFn: (input: UpdateReviewRequest) =>
      reviewService.updateReview(input),
    onMutate: async (input) => {
      const context = await prepareReviewOptimisticUpdate(
        queryClient,
        productId,
        page,
        limit,
      );
      const currentReview = context.previousReviews?.items.find(
        (review) => review.id === input.id,
      );
      const optimisticReview = mergeReviewUpdate(currentReview, {
        rating: input.rating,
        title: input.title,
        comment: input.comment,
      });

      if (optimisticReview) {
        setReviewsSnapshot(
          queryClient,
          productId,
          page,
          limit,
          createReviewListWithUpdated(
            context.previousReviews,
            optimisticReview,
          ),
        );
        setRatingSummarySnapshot(
          queryClient,
          productId,
          applyReviewToSummary(
            context.previousSummary,
            optimisticReview,
            "update",
            currentReview?.rating,
          ),
        );
      }

      return context;
    },
    onError: (_error, _variables, context) => {
      if (!context) {
        return;
      }

      setReviewsSnapshot(
        queryClient,
        context.productId,
        context.page,
        context.limit,
        context.previousReviews,
      );
      setRatingSummarySnapshot(
        queryClient,
        context.productId,
        context.previousSummary,
      );
    },
    onSuccess: (review, _variables, context) => {
      if (!context) {
        return;
      }

      setReviewsSnapshot(
        queryClient,
        context.productId,
        context.page,
        context.limit,
        createReviewListWithUpdated(context.previousReviews, review),
      );
    },
    onSettled: (_data, error, _variables, context) => {
      if (error && context) {
        void queryClient.invalidateQueries({
          queryKey: REVIEWS_QUERY_KEYS.list(
            context.productId,
            context.page,
            context.limit,
          ),
        });
        void queryClient.invalidateQueries({
          queryKey: REVIEWS_QUERY_KEYS.summary(context.productId),
        });
      }
    },
  });
}

export function useDeleteReview(productId: string, page: number, limit: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: REVIEWS_MUTATION_KEYS.delete("review"),
    mutationFn: (id: string) => reviewService.deleteReview(id),
    onMutate: async (id) => {
      const context = await prepareReviewOptimisticUpdate(
        queryClient,
        productId,
        page,
        limit,
      );
      const deletedReview = context.previousReviews?.items.find(
        (review) => review.id === id,
      );

      setReviewsSnapshot(
        queryClient,
        productId,
        page,
        limit,
        createReviewListWithRemoved(context.previousReviews, id),
      );

      if (deletedReview) {
        setRatingSummarySnapshot(
          queryClient,
          productId,
          applyReviewToSummary(
            context.previousSummary,
            deletedReview,
            "delete",
          ),
        );
      }

      return context;
    },
    onError: (_error, _variables, context) => {
      if (!context) {
        return;
      }

      setReviewsSnapshot(
        queryClient,
        context.productId,
        context.page,
        context.limit,
        context.previousReviews,
      );
      setRatingSummarySnapshot(
        queryClient,
        context.productId,
        context.previousSummary,
      );
    },
    onSettled: (_data, error, _variables, context) => {
      if (error && context) {
        void queryClient.invalidateQueries({
          queryKey: REVIEWS_QUERY_KEYS.list(
            context.productId,
            context.page,
            context.limit,
          ),
        });
        void queryClient.invalidateQueries({
          queryKey: REVIEWS_QUERY_KEYS.summary(context.productId),
        });
      }
    },
  });
}
