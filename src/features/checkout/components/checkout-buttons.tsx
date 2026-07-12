"use client";

import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { CHECKOUT_LABELS } from "@/features/checkout/constants";
import { cn } from "@/lib/utils";

type CheckoutButtonsProps = {
  showBack?: boolean;
  showContinue?: boolean;
  continueLabel?: string;
  isContinueLoading?: boolean;
  isContinueDisabled?: boolean;
  onBack?: () => void;
  onContinue?: () => void;
  className?: string;
};

function CheckoutButtons({
  showBack = false,
  showContinue = true,
  continueLabel = "Continue",
  isContinueLoading = false,
  isContinueDisabled = false,
  onBack,
  onContinue,
  className,
}: CheckoutButtonsProps) {
  return (
    <div
      data-slot="checkout-buttons"
      className={cn("flex flex-col-reverse gap-3 sm:flex-row sm:flex-wrap", className)}
    >
      {showBack ? (
        <Button
          type="button"
          variant="outline"
          onClick={onBack}
          disabled={isContinueLoading}
          className="sm:min-w-28"
        >
          Back
        </Button>
      ) : null}
      {showContinue ? (
        <Button
          type="button"
          onClick={onContinue}
          disabled={isContinueDisabled || isContinueLoading}
          aria-busy={isContinueLoading}
          className="sm:min-w-32"
        >
          {isContinueLoading ? (
            <>
              <Spinner className="size-4" />
              {CHECKOUT_LABELS.placingOrder}
            </>
          ) : (
            continueLabel
          )}
        </Button>
      ) : null}
    </div>
  );
}

export { CheckoutButtons };
