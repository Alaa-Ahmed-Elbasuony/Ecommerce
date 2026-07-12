"use client";

import {
  CHECKOUT_STEP_LABELS,
  CHECKOUT_STEPS,
  type CheckoutStepId,
} from "@/features/checkout/constants";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

type CheckoutStepperProps = {
  currentStep: CheckoutStepId;
  completedSteps?: CheckoutStepId[];
  className?: string;
};

function CheckoutStepper({
  currentStep,
  completedSteps = [],
  className,
}: CheckoutStepperProps) {
  const currentIndex = CHECKOUT_STEPS.indexOf(currentStep);

  return (
    <nav
      data-slot="checkout-stepper"
      aria-label="Checkout progress"
      className={cn("w-full", className)}
    >
      <ol className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-2">
        {CHECKOUT_STEPS.map((step, index) => {
          const isComplete =
            completedSteps.includes(step) || index < currentIndex;
          const isCurrent = step === currentStep;

          return (
            <li
              key={step}
              className="flex flex-col items-center gap-2 text-center"
            >
              <span
                className={cn(
                  "flex size-8 items-center justify-center rounded-full border text-xs font-semibold transition-colors duration-300",
                  isCurrent && "border-foreground bg-foreground text-background",
                  isComplete &&
                    !isCurrent &&
                    "border-foreground bg-foreground/10 text-foreground",
                  !isCurrent &&
                    !isComplete &&
                    "border-border text-muted-foreground",
                )}
                aria-current={isCurrent ? "step" : undefined}
              >
                {isComplete && !isCurrent ? (
                  <Check className="size-4" aria-hidden="true" />
                ) : (
                  index + 1
                )}
              </span>
              <span
                className={cn(
                  "text-xs font-medium transition-colors duration-300",
                  isCurrent && "text-foreground",
                  !isCurrent && "text-muted-foreground",
                )}
              >
                {CHECKOUT_STEP_LABELS[step]}
              </span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export { CheckoutStepper };
