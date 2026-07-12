"use client";

import { useEffect } from "react";

import { AppContainer } from "@/components/layout/app-container";
import { AboutErrorState } from "@/features/about/components/about-error-state";

type AboutErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function AboutError({ error, reset }: AboutErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <AppContainer as="section" className="py-16">
      <AboutErrorState error={error} onRetry={reset} />
    </AppContainer>
  );
}
