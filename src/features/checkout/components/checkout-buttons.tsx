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
  stickyOnMobile?: boolean;
};

function CheckoutButtons({
  showBack = false,
  showContinue = true,
  continueLabel = CHECKOUT_LABELS.continue,
  isContinueLoading = false,
  isContinueDisabled = false,
  onBack,
  onContinue,
  className,
  stickyOnMobile = true,
}: CheckoutButtonsProps) {
  return (
    <div
      data-slot="checkout-buttons"
      className={cn(
        "flex flex-col gap-3",
        stickyOnMobile &&
          "border-border/60 bg-background/90 fixed inset-x-0 bottom-0 z-40 border-t p-4 backdrop-blur-md sm:static sm:z-auto sm:border-0 sm:bg-transparent sm:p-0 sm:backdrop-blur-none",
        className,
      )}
    >
      {showContinue ? (
        <Button
          type="button"
          size="lg"
          onClick={onContinue}
          disabled={isContinueDisabled || isContinueLoading}
          aria-busy={isContinueLoading}
          className="h-12 w-full text-base font-semibold sm:h-10 sm:text-sm"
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

      {showBack ? (
        <Button
          type="button"
          variant="link"
          onClick={onBack}
          disabled={isContinueLoading}
          className="text-muted-foreground hover:text-foreground h-auto w-full py-1 text-sm font-medium"
        >
          {CHECKOUT_LABELS.back}
        </Button>
      ) : null}
    </div>
  );
}

export { CheckoutButtons };
