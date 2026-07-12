"use client";

import { useEffect } from "react";

import { AppContainer } from "@/components/layout/app-container";
import { Button } from "@/components/ui/button";
import { ErrorState } from "@/components/ui/error-state";
import { getErrorMessage } from "@/shared/utils/error";

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <AppContainer as="section" className="py-16">
      <ErrorState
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
