"use client";

import { useEffect } from "react";

import { AppContainer } from "@/components/layout/app-container";
import { Button } from "@/components/ui/button";
import { ErrorState } from "@/components/ui/error-state";
import { getErrorMessage } from "@/shared/utils/error";

type AuthErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function AuthErrorPage({ error, reset }: AuthErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <AppContainer as="section" className="flex justify-center py-16">
      <ErrorState
        title="Something went wrong"
        description={getErrorMessage(
          error,
          "An unexpected error occurred while loading this page.",
        )}
        action={
          <Button onClick={reset} type="button">
            Try again
          </Button>
        }
      />
    </AppContainer>
  );
}
