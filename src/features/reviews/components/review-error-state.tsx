"use client";

import { Button } from "@/components/ui/button";
import { ErrorState } from "@/components/ui/error-state";
import { REVIEWS_LABELS } from "@/features/reviews/constants";
import { getReviewErrorMessage } from "@/features/reviews/utils";
import { cn } from "@/lib/utils";

type ReviewErrorStateProps = {
  error: unknown;
  onRetry?: () => void;
  className?: string;
};

function ReviewErrorState({
  error,
  onRetry,
  className,
}: ReviewErrorStateProps) {
  return (
    <ErrorState
      title={REVIEWS_LABELS.errorTitle}
      description={getReviewErrorMessage(error)}
      className={cn(className)}
      action={
        onRetry ? (
          <Button type="button" variant="outline" onClick={onRetry}>
            {REVIEWS_LABELS.retry}
          </Button>
        ) : undefined
      }
    />
  );
}

export { ReviewErrorState };
