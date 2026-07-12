import { type ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { ErrorState } from "@/components/ui/error-state";
import { getProductErrorMessage } from "@/features/products/utils/product-errors";

type ProductErrorProps = {
  error: unknown;
  onRetry?: () => void;
  action?: ReactNode;
};

function ProductError({ error, onRetry, action }: ProductErrorProps) {
  const description = getProductErrorMessage(error);

  return (
    <ErrorState
      title="Unable to load products"
      description={description}
      action={
        action ??
        (onRetry ? (
          <Button type="button" variant="outline" onClick={onRetry}>
            Try again
          </Button>
        ) : null)
      }
    />
  );
}

export { ProductError };
