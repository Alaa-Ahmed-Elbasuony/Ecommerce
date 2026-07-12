"use client";

import { useEffect } from "react";

import { AppContainer } from "@/components/layout/app-container";
import { CategoryErrorState } from "@/features/categories/components/category-error-state";

type CategoriesErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function CategoriesError({ error, reset }: CategoriesErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <AppContainer as="section" className="py-16">
      <CategoryErrorState error={error} onRetry={reset} />
    </AppContainer>
  );
}
