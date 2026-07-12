"use client";

import { Button } from "@/components/ui/button";
import { ErrorState } from "@/components/ui/error-state";
import { ABOUT_LABELS } from "@/features/about/constants";

type AboutErrorStateProps = {
  error: unknown;
  onRetry?: () => void;
};

function AboutErrorState({ error, onRetry }: AboutErrorStateProps) {
  const description =
    error instanceof Error
      ? error.message
      : "An unexpected error occurred while loading the about page.";

  return (
    <ErrorState
      title={ABOUT_LABELS.errorTitle}
      description={description}
      action={
        onRetry ? (
          <Button type="button" variant="outline" onClick={onRetry}>
            {ABOUT_LABELS.retry}
          </Button>
        ) : null
      }
    />
  );
}

export { AboutErrorState };
