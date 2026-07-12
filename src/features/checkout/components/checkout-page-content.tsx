"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import dynamic from "next/dynamic";
import { useMemo, useState } from "react";
import { FormProvider, useForm, useWatch } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { BillingAddressForm } from "@/features/checkout/components/billing-address-form";
import { CheckoutError } from "@/features/checkout/components/checkout-error";
import { CheckoutLayout } from "@/features/checkout/components/checkout-layout";
import { CheckoutProgress } from "@/features/checkout/components/checkout-progress";
import {
  CheckoutSkeleton,
  OrderSummarySkeleton,
} from "@/features/checkout/components/checkout-skeleton";
import { DeliveryMethodSelector } from "@/features/checkout/components/delivery-method-selector";
import { OrderSummary } from "@/features/checkout/components/order-summary";
import { PaymentMethodSelector } from "@/features/checkout/components/payment-method-selector";
import { PlaceOrderButton } from "@/features/checkout/components/place-order-button";
import { ShippingAddressForm } from "@/features/checkout/components/shipping-address-form";
import { SuccessPlaceholder } from "@/features/checkout/components/success-placeholder";
import {
  CHECKOUT_LABELS,
  CHECKOUT_STEPS,
  type CheckoutStepId,
} from "@/features/checkout/constants";
import { useCheckoutSummary, usePlaceOrder } from "@/features/checkout/hooks";
import {
  checkoutFormSchema,
  type CheckoutFormValues,
} from "@/features/checkout/schemas";
import type { PlaceOrderResult } from "@/features/checkout/types";
import {
  getCheckoutErrorMessage,
  resolveCheckoutFormValues,
} from "@/features/checkout/utils";
import { checkoutDefaultValues } from "@/features/checkout/utils/checkout-defaults";
import { EmptyCart } from "@/features/cart/components/empty-cart";
import { useCart } from "@/features/cart/hooks";

const ReviewOrder = dynamic(
  () =>
    import("@/features/checkout/components/review-order").then(
      (module) => module.ReviewOrder,
    ),
  {
    loading: () => <CheckoutSkeleton />,
    ssr: false,
  },
);

const defaultValues = checkoutDefaultValues;

const stepFieldMap: Record<CheckoutStepId, Array<keyof CheckoutFormValues | string>> = {
  shipping: [
    "shippingAddress.firstName",
    "shippingAddress.lastName",
    "shippingAddress.email",
    "shippingAddress.phone",
    "shippingAddress.addressLine1",
    "shippingAddress.city",
    "shippingAddress.state",
    "shippingAddress.postalCode",
    "shippingAddress.country",
  ],
  billing: ["sameAsShipping", "billingAddress"],
  payment: ["deliveryMethodId", "paymentMethodId"],
  review: [],
};

function CheckoutPageContent() {
  const [currentStep, setCurrentStep] =
    useState<CheckoutStepId>("shipping");
  const [placedOrder, setPlacedOrder] = useState<PlaceOrderResult | null>(
    null,
  );

  const methods = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutFormSchema),
    defaultValues,
    mode: "onBlur",
  });

  const formValues = useWatch({ control: methods.control });
  const { data: cart, isLoading: isCartLoading } = useCart();
  const placeOrderMutation = usePlaceOrder();

  const summaryEnabled = useMemo(() => {
    return (
      currentStep === "review" &&
      checkoutFormSchema.safeParse(formValues).success
    );
  }, [currentStep, formValues]);

  const {
    data: summary,
    isLoading: isSummaryLoading,
    isError: isSummaryError,
    error: summaryError,
    refetch: refetchSummary,
  } = useCheckoutSummary({
    input: resolveCheckoutFormValues(formValues),
    enabled: summaryEnabled,
  });

  if (placedOrder) {
    return <SuccessPlaceholder result={placedOrder} />;
  }

  if (isCartLoading) {
    return <CheckoutSkeleton />;
  }

  if (!cart || cart.items.length === 0) {
    return <EmptyCart />;
  }

  const currentStepIndex = CHECKOUT_STEPS.indexOf(currentStep);
  const isLastStep = currentStepIndex === CHECKOUT_STEPS.length - 1;

  const goToNextStep = async () => {
    const fields = stepFieldMap[currentStep];
    const isValid = await methods.trigger(
      fields as Parameters<typeof methods.trigger>[0],
    );

    if (!isValid) {
      return;
    }

    if (isLastStep) {
      try {
        const result = await placeOrderMutation.mutateAsync(methods.getValues());
        setPlacedOrder(result);
      } catch {
        // surfaced via mutation state
      }
      return;
    }

    const nextStep = CHECKOUT_STEPS[currentStepIndex + 1];

    if (nextStep) {
      setCurrentStep(nextStep);
    }
  };

  const goToPreviousStep = () => {
    if (currentStepIndex === 0) {
      return;
    }

    const previousStep = CHECKOUT_STEPS[currentStepIndex - 1];

    if (previousStep) {
      setCurrentStep(previousStep);
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case "shipping":
        return <ShippingAddressForm />;
      case "billing":
        return <BillingAddressForm />;
      case "payment":
        return (
          <div className="space-y-6">
            <DeliveryMethodSelector />
            <PaymentMethodSelector />
          </div>
        );
      case "review":
        return (
          <div className="space-y-4">
            <ReviewOrder />
            {isSummaryError ? (
              <CheckoutError
                error={summaryError}
                onRetry={() => void refetchSummary()}
              />
            ) : null}
            {placeOrderMutation.isError ? (
              <p className="text-destructive text-sm" role="alert">
                {getCheckoutErrorMessage(placeOrderMutation.error)}
              </p>
            ) : null}
            <PlaceOrderButton
              isLoading={placeOrderMutation.isPending}
              onClick={() => void goToNextStep()}
            />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={(event) => event.preventDefault()}
        noValidate
        className="space-y-8"
      >
        <CheckoutProgress currentStep={currentStep} />
        <CheckoutLayout
          sidebar={
            summaryEnabled && summary ? (
              <OrderSummary summary={summary} />
            ) : (
              <OrderSummarySkeleton />
            )
          }
        >
          {renderStep()}
          {currentStep !== "review" ? (
            <div className="flex flex-wrap gap-3">
              {currentStepIndex > 0 ? (
                <Button type="button" variant="outline" onClick={goToPreviousStep}>
                  Back
                </Button>
              ) : null}
              <Button type="button" onClick={() => void goToNextStep()}>
                Continue
              </Button>
            </div>
          ) : (
            <Button
              type="button"
              variant="outline"
              onClick={goToPreviousStep}
              className="mt-2"
            >
              Back
            </Button>
          )}
        </CheckoutLayout>
        {summaryEnabled && isSummaryLoading ? (
          <p className="sr-only" aria-live="polite">
            {CHECKOUT_LABELS.loading}
          </p>
        ) : null}
      </form>
    </FormProvider>
  );
}

export { CheckoutPageContent };
