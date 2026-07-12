"use client";

import { type ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { ErrorState } from "@/components/ui/error-state";
import { CATEGORY_LABELS } from "@/features/categories/constants";
import { getCategoryErrorMessage } from "@/features/categories/utils/category-errors";

type CategoryErrorStateProps = {
  error: unknown;
  onRetry?: () => void;
  action?: ReactNode;
};

function CategoryErrorState({
  error,
  onRetry,
  action,
}: CategoryErrorStateProps) {
  return (
    <ErrorState
      title={CATEGORY_LABELS.errorTitle}
      description={getCategoryErrorMessage(error)}
      action={
        action ??
        (onRetry ? (
          <Button type="button" variant="outline" onClick={onRetry}>
            {CATEGORY_LABELS.retry}
          </Button>
        ) : null)
      }
    />
  );
}

export { CategoryErrorState };
