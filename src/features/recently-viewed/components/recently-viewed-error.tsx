"use client";

import { Button } from "@/components/ui/button";
import { ErrorState } from "@/components/ui/error-state";
import { RECENTLY_VIEWED_LABELS } from "@/features/recently-viewed/constants";
import { getRecentlyViewedErrorMessage } from "@/features/recently-viewed/utils";

type RecentlyViewedErrorProps = {
  error: unknown;
  onRetry?: () => void;
};

function RecentlyViewedError({ error, onRetry }: RecentlyViewedErrorProps) {
  return (
    <ErrorState
      title={RECENTLY_VIEWED_LABELS.errorTitle}
      description={getRecentlyViewedErrorMessage(error)}
      action={
        onRetry ? (
          <Button type="button" variant="outline" onClick={onRetry}>
            {RECENTLY_VIEWED_LABELS.retry}
          </Button>
        ) : null
      }
    />
  );
}

export { RecentlyViewedError };
