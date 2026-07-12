"use client";

import { useEffect } from "react";

import { AppContainer } from "@/components/layout/app-container";
import { WishlistError } from "@/features/wishlist";

type WishlistRouteErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function WishlistRouteError({
  error,
  reset,
}: WishlistRouteErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <AppContainer as="section" className="py-16">
      <WishlistError error={error} onRetry={reset} />
    </AppContainer>
  );
}
