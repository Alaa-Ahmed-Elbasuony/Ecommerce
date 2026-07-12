"use client";

import { Button } from "@/components/ui/button";
import { ErrorState } from "@/components/ui/error-state";
import { PROFILE_LABELS } from "@/features/profile/constants";
import { getProfileErrorMessage } from "@/features/profile/utils";

type ProfileErrorStateProps = {
  error: unknown;
  onRetry?: () => void;
  title?: string;
};

function ProfileErrorState({
  error,
  onRetry,
  title = PROFILE_LABELS.errorTitle,
}: ProfileErrorStateProps) {
  return (
    <ErrorState
      title={title}
      description={getProfileErrorMessage(error)}
      action={
        onRetry ? (
          <Button type="button" variant="outline" onClick={onRetry}>
            {PROFILE_LABELS.retry}
          </Button>
        ) : undefined
      }
    />
  );
}

export { ProfileErrorState };
