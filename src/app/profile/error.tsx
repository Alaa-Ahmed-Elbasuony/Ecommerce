"use client";

import { Button } from "@/components/ui/button";
import { ErrorState } from "@/components/ui/error-state";
import { PROFILE_LABELS } from "@/features/profile/constants";
import { getProfileErrorMessage } from "@/features/profile/utils";

type ProfileErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ProfileErrorPage({
  error,
  reset,
}: ProfileErrorPageProps) {
  return (
    <ErrorState
      title={PROFILE_LABELS.errorTitle}
      description={getProfileErrorMessage(error)}
      action={
        <Button type="button" variant="outline" onClick={reset}>
          {PROFILE_LABELS.retry}
        </Button>
      }
    />
  );
}
