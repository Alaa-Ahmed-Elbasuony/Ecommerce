"use client";

import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { CHECKOUT_LABELS } from "@/features/checkout/constants";

type PlaceOrderButtonProps = {
  isLoading?: boolean;
  disabled?: boolean;
  onClick?: () => void;
};

function PlaceOrderButton({
  isLoading = false,
  disabled = false,
  onClick,
}: PlaceOrderButtonProps) {
  return (
    <Button
      type="button"
      className="w-full"
      disabled={disabled || isLoading}
      onClick={onClick}
      aria-busy={isLoading}
    >
      {isLoading ? (
        <>
          <Spinner className="size-4" />
          {CHECKOUT_LABELS.placingOrder}
        </>
      ) : (
        CHECKOUT_LABELS.placeOrder
      )}
    </Button>
  );
}

export { PlaceOrderButton };
