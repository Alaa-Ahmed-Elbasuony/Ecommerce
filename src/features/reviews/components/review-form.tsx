"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { AuthFormMessage } from "@/features/auth/components/auth-form-message";
import {
  applyServerFieldErrors,
  getFormErrorMessage,
} from "@/features/auth/utils/map-server-errors";
import { StarRating } from "@/features/reviews/components/star-rating";
import {
  REVIEW_COMMENT_MAX_LENGTH,
  REVIEWS_LABELS,
} from "@/features/reviews/constants";
import {
  useCreateReview,
  useUpdateReview,
} from "@/features/reviews/hooks";
import {
  reviewFormSchema,
  type ReviewFormValues,
} from "@/features/reviews/schemas";
import type { Review } from "@/features/reviews/types";
import { mapReviewToFormValues } from "@/features/reviews/utils";
import { cn } from "@/lib/utils";

const EMPTY_FORM_VALUES: ReviewFormValues = {
  rating: 0,
  title: "",
  comment: "",
};

type ReviewFormProps = {
  productId: string;
  page: number;
  limit: number;
  review?: Review;
  onSuccess?: () => void;
  onCancel?: () => void;
  className?: string;
  formId?: string;
  hideActions?: boolean;
};

function ReviewForm({
  productId,
  page,
  limit,
  review,
  onSuccess,
  onCancel,
  className,
  formId = "review-form",
  hideActions = false,
}: ReviewFormProps) {
  const isEditing = Boolean(review);
  const createReviewMutation = useCreateReview(productId, page, limit);
  const updateReviewMutation = useUpdateReview(productId, page, limit);
  const activeMutation = isEditing
    ? updateReviewMutation
    : createReviewMutation;

  const {
    register,
    handleSubmit,
    control,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ReviewFormValues>({
    resolver: zodResolver(reviewFormSchema),
    defaultValues: review ? mapReviewToFormValues(review) : EMPTY_FORM_VALUES,
  });

  const onSubmit = handleSubmit(async (values) => {
    try {
      if (isEditing && review) {
        await updateReviewMutation.mutateAsync({
          id: review.id,
          ...values,
        });
      } else {
        await createReviewMutation.mutateAsync({
          productId,
          ...values,
        });
      }

      onSuccess?.();
    } catch (error) {
      applyServerFieldErrors(error, setError);
    }
  });

  const isLoading = isSubmitting || activeMutation.isPending;
  const formError = activeMutation.isError
    ? getFormErrorMessage(
        activeMutation.error,
        isEditing
          ? "Unable to update your review. Please try again."
          : "Unable to submit your review. Please try again.",
      )
    : undefined;
  const successMessage = activeMutation.isSuccess
    ? isEditing
      ? REVIEWS_LABELS.reviewUpdated
      : REVIEWS_LABELS.reviewCreated
    : undefined;

  return (
    <form
      id={formId}
      onSubmit={onSubmit}
      noValidate
      className={cn("space-y-6", className)}
    >
      <div className="space-y-2">
        <Label htmlFor={`${formId}-rating`}>{REVIEWS_LABELS.rating}</Label>
        <Controller
          name="rating"
          control={control}
          render={({ field }) => (
            <StarRating
              value={field.value}
              onChange={field.onChange}
              disabled={isLoading}
              aria-label={REVIEWS_LABELS.rating}
            />
          )}
        />
        {errors.rating?.message ? (
          <p
            id={`${formId}-rating-error`}
            className="text-destructive text-sm"
            role="alert"
          >
            {errors.rating.message}
          </p>
        ) : null}
      </div>

      <div className="space-y-2">
        <Label htmlFor={`${formId}-title`}>{REVIEWS_LABELS.title}</Label>
        <Input
          id={`${formId}-title`}
          disabled={isLoading}
          aria-invalid={Boolean(errors.title)}
          aria-describedby={
            errors.title ? `${formId}-title-error` : undefined
          }
          {...register("title")}
        />
        {errors.title?.message ? (
          <p
            id={`${formId}-title-error`}
            className="text-destructive text-sm"
            role="alert"
          >
            {errors.title.message}
          </p>
        ) : null}
      </div>

      <div className="space-y-2">
        <Label htmlFor={`${formId}-comment`}>{REVIEWS_LABELS.comment}</Label>
        <Textarea
          id={`${formId}-comment`}
          disabled={isLoading}
          maxLength={REVIEW_COMMENT_MAX_LENGTH}
          aria-invalid={Boolean(errors.comment)}
          aria-describedby={
            errors.comment ? `${formId}-comment-error` : undefined
          }
          {...register("comment")}
        />
        {errors.comment?.message ? (
          <p
            id={`${formId}-comment-error`}
            className="text-destructive text-sm"
            role="alert"
          >
            {errors.comment.message}
          </p>
        ) : null}
      </div>

      <AuthFormMessage id={`${formId}-error`} message={formError} />
      <AuthFormMessage
        id={`${formId}-success`}
        message={successMessage}
        variant="success"
      />

      {hideActions ? null : (
        <div className="flex flex-wrap gap-3">
          <Button type="submit" disabled={isLoading}>
            {isLoading
              ? isEditing
                ? REVIEWS_LABELS.updatingReview
                : REVIEWS_LABELS.savingReview
              : isEditing
                ? REVIEWS_LABELS.updateReview
                : REVIEWS_LABELS.saveReview}
          </Button>
          {onCancel ? (
            <Button
              type="button"
              variant="outline"
              disabled={isLoading}
              onClick={onCancel}
            >
              {REVIEWS_LABELS.cancel}
            </Button>
          ) : null}
        </div>
      )}
    </form>
  );
}

export { ReviewForm };
