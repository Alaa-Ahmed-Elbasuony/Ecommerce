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
  const progressPercent =
    CHECKOUT_STEPS.length <= 1
      ? 100
      : (currentIndex / (CHECKOUT_STEPS.length - 1)) * 100;

  return (
    <nav
      data-slot="checkout-stepper"
      aria-label="Checkout progress"
      className={cn("w-full space-y-4", className)}
    >
      <div
        className="bg-muted/60 relative h-1 overflow-hidden rounded-full"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progressPercent)}
        aria-label={`Step ${currentIndex + 1} of ${CHECKOUT_STEPS.length}`}
      >
        <div
          className="bg-foreground absolute inset-y-0 left-0 rounded-full transition-all duration-300 ease-out"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <ol className="flex items-center justify-between gap-4">
        {CHECKOUT_STEPS.map((step, index) => {
          const isComplete =
            completedSteps.includes(step) || index < currentIndex;
          const isCurrent = step === currentStep;

          return (
            <li
              key={step}
              className="flex min-w-0 flex-1 items-center gap-2"
              aria-current={isCurrent ? "step" : undefined}
            >
              <span
                className={cn(
                  "flex size-6 shrink-0 items-center justify-center rounded-full border text-[0.65rem] font-semibold transition-all duration-200",
                  isCurrent && "border-foreground bg-foreground text-background",
                  isComplete &&
                    !isCurrent &&
                    "border-foreground/40 bg-foreground/10 text-foreground",
                  !isCurrent &&
                    !isComplete &&
                    "border-border/80 text-muted-foreground bg-transparent",
                )}
              >
                {isComplete && !isCurrent ? (
                  <Check className="size-3.5" aria-hidden="true" />
                ) : (
                  <span aria-hidden="true">{index + 1}</span>
                )}
              </span>
              <span
                className={cn(
                  "truncate text-xs font-medium transition-colors duration-200 sm:text-sm",
                  isCurrent && "text-foreground",
                  isComplete && !isCurrent && "text-foreground/80",
                  !isCurrent && !isComplete && "text-muted-foreground",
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
