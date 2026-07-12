import {
  CHECKOUT_STEP_LABELS,
  CHECKOUT_STEPS,
  type CheckoutStepId,
} from "@/features/checkout/constants";
import { cn } from "@/lib/utils";

type CheckoutProgressProps = {
  currentStep: CheckoutStepId;
  className?: string;
};

function CheckoutProgress({ currentStep, className }: CheckoutProgressProps) {
  const currentIndex = CHECKOUT_STEPS.indexOf(currentStep);

  return (
    <nav
      data-slot="checkout-progress"
      aria-label="Checkout progress"
      className={cn("w-full", className)}
    >
      <ol className="grid grid-cols-4 gap-2">
        {CHECKOUT_STEPS.map((step, index) => {
          const isComplete = index < currentIndex;
          const isCurrent = step === currentStep;

          return (
            <li key={step} className="flex flex-col items-center gap-2 text-center">
              <span
                className={cn(
                  "flex size-8 items-center justify-center rounded-full border text-xs font-semibold",
                  isCurrent && "border-foreground bg-foreground text-background",
                  isComplete && "border-foreground bg-foreground/10",
                  !isCurrent && !isComplete && "border-border text-muted-foreground",
                )}
                aria-current={isCurrent ? "step" : undefined}
              >
                {index + 1}
              </span>
              <span className="text-xs font-medium">
                {CHECKOUT_STEP_LABELS[step]}
              </span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export { CheckoutProgress };
