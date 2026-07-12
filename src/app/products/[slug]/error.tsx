"use client";

import { useEffect } from "react";

import { AppContainer } from "@/components/layout/app-container";
import { ProductError } from "@/features/products/components/product-error";

type ProductDetailErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ProductDetailError({
  error,
  reset,
}: ProductDetailErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <AppContainer as="section" className="py-16">
      <ProductError error={error} onRetry={reset} />
    </AppContainer>
  );
}
