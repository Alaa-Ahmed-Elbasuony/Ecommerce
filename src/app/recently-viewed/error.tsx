"use client";

import { useEffect } from "react";

import { AppContainer } from "@/components/layout/app-container";
import { RecentlyViewedError } from "@/features/recently-viewed/components/recently-viewed-error";

type RecentlyViewedRouteErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function RecentlyViewedRouteError({
  error,
  reset,
}: RecentlyViewedRouteErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <AppContainer as="section" className="py-16">
      <RecentlyViewedError error={error} onRetry={reset} />
    </AppContainer>
  );
}
