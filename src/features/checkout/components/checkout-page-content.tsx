"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useCallback, useMemo, useState } from "react";
import { FormProvider, useForm } from "react-hook-form";

import { CheckoutButtons } from "@/features/checkout/components/checkout-buttons";
import { CheckoutLayout } from "@/features/checkout/components/checkout-layout";
import { CheckoutStepper } from "@/features/checkout/components/checkout-stepper";
import {
  CheckoutSkeleton,
} from "@/features/checkout/components/checkout-skeleton";
import { OrderSummarySidebar } from "@/features/checkout/components/order-summary-sidebar";
import { PaymentForm } from "@/features/checkout/components/payment-form";
import { ShippingForm } from "@/features/checkout/components/shipping-form";
import {
  CHECKOUT_LABELS,
  CHECKOUT_ROUTES,
  CHECKOUT_STEPS,
  type CheckoutStepId,
} from "@/features/checkout/constants";
import {
  useCheckoutPersistence,
  usePreventAccidentalRefresh,
} from "@/features/checkout/hooks/use-checkout-persistence";
import { usePlaceOrder } from "@/features/checkout/hooks";
import {
  checkoutFormSchema,
  type CheckoutFormValues,
} from "@/features/checkout/schemas";
import { useCheckoutStore } from "@/features/checkout/store/checkout-store";
import { getCheckoutErrorMessage } from "@/features/checkout/utils";
import { checkoutDefaultValues } from "@/features/checkout/utils/checkout-defaults";
import { focusFirstInvalidField } from "@/features/checkout/utils/focus-first-error";
import { EmptyCart } from "@/features/cart/components/empty-cart";
import { useCart } from "@/features/cart/hooks";
import { toast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

const shippingFieldNames = [
  "shippingAddress.firstName",
  "shippingAddress.lastName",
  "shippingAddress.email",
  "shippingAddress.phone",
  "shippingAddress.country",
  "shippingAddress.state",
  "shippingAddress.city",
  "shippingAddress.postalCode",
  "shippingAddress.addressLine1",
  "shippingAddress.addressLine2",
  "sameAsShipping",
  "deliveryMethodId",
] as const;

const billingFieldNames = [
  "billingAddress.firstName",
  "billingAddress.lastName",
  "billingAddress.email",
  "billingAddress.phone",
  "billingAddress.country",
  "billingAddress.state",
  "billingAddress.city",
  "billingAddress.postalCode",
  "billingAddress.addressLine1",
  "billingAddress.addressLine2",
] as const;

function getShippingStepFields(
  sameAsShipping: boolean,
): Array<keyof CheckoutFormValues | string> {
  if (sameAsShipping) {
    return [...shippingFieldNames];
  }

  return [...shippingFieldNames, ...billingFieldNames];
}

function getPaymentStepFields(
  paymentMethodId: string,
): Array<keyof CheckoutFormValues | string> {
  const fields: Array<keyof CheckoutFormValues | string> = ["paymentMethodId"];

  if (paymentMethodId === "card") {
    fields.push(
      "paymentDetails.cardholderName",
      "paymentDetails.cardNumber",
      "paymentDetails.expiry",
      "paymentDetails.cvv",
    );
  }

  return fields;
}

function CheckoutPageContent() {
  const router = useRouter();
  const [isTransitioning, setIsTransitioning] = useState(false);

  const currentStep = useCheckoutStore((state) => state.currentStep);
  const completedSteps = useCheckoutStore((state) => state.completedSteps);
  const setCurrentStep = useCheckoutStore((state) => state.setCurrentStep);
  const markStepComplete = useCheckoutStore((state) => state.markStepComplete);
  const setLastOrderResult = useCheckoutStore(
    (state) => state.setLastOrderResult,
  );
  const resetCheckout = useCheckoutStore((state) => state.resetCheckout);
  const persistedFormValues = useCheckoutStore((state) => state.formValues);

  const methods = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutFormSchema),
    defaultValues: persistedFormValues ?? checkoutDefaultValues,
    mode: "onTouched",
    reValidateMode: "onChange",
  });

  useCheckoutPersistence(methods);
  usePreventAccidentalRefresh(currentStep === "payment");

  const { data: cart, isLoading: isCartLoading } = useCart();
  const placeOrderMutation = usePlaceOrder();

  const currentStepIndex = CHECKOUT_STEPS.indexOf(currentStep);
  const isPaymentStep = currentStep === "payment";
  const sameAsShipping = methods.watch("sameAsShipping");
  const paymentMethodId = methods.watch("paymentMethodId");

  const stepFields = useMemo(() => {
    if (currentStep === "shipping") {
      return getShippingStepFields(sameAsShipping);
    }

    return getPaymentStepFields(paymentMethodId);
  }, [currentStep, sameAsShipping, paymentMethodId]);

  const transitionToStep = useCallback(
    (nextStep: CheckoutStepId) => {
      setIsTransitioning(true);
      window.setTimeout(() => {
        setCurrentStep(nextStep);
        setIsTransitioning(false);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }, 200);
    },
    [setCurrentStep],
  );

  const placeOrder = async () => {
    const isFormValid = await methods.trigger();

    if (!isFormValid) {
      focusFirstInvalidField(methods.formState.errors);
      return;
    }

    try {
      const result = await placeOrderMutation.mutateAsync(methods.getValues());
      setLastOrderResult(result);
      resetCheckout();
      toast.success(CHECKOUT_LABELS.orderPlaced, {
        description: result.message,
      });
      router.push(
        `${CHECKOUT_ROUTES.success}?orderId=${encodeURIComponent(result.orderId)}`,
      );
    } catch (error) {
      toast.error(CHECKOUT_LABELS.orderFailed, {
        description: getCheckoutErrorMessage(error),
      });
    }
  };

  const goToNextStep = async () => {
    if (isPaymentStep) {
      const isStepValid = await methods.trigger(
        stepFields as Parameters<typeof methods.trigger>[0],
      );

      if (!isStepValid) {
        focusFirstInvalidField(methods.formState.errors);
        return;
      }

      await placeOrder();
      return;
    }

    const isValid = await methods.trigger(
      stepFields as Parameters<typeof methods.trigger>[0],
    );

    if (!isValid) {
      focusFirstInvalidField(methods.formState.errors);
      return;
    }

    markStepComplete(currentStep);
    const nextStep = CHECKOUT_STEPS[currentStepIndex + 1];

    if (nextStep) {
      transitionToStep(nextStep);
    }
  };

  const goToPreviousStep = () => {
    if (currentStepIndex === 0) {
      return;
    }

    const previousStep = CHECKOUT_STEPS[currentStepIndex - 1];

    if (previousStep) {
      transitionToStep(previousStep);
    }
  };

  if (isCartLoading) {
    return <CheckoutSkeleton />;
  }

  if (!cart || cart.items.length === 0) {
    return <EmptyCart />;
  }

  const renderStep = () => {
    switch (currentStep) {
      case "shipping":
        return <ShippingForm />;
      case "payment":
        return (
          <div className="space-y-4">
            <PaymentForm />
            {placeOrderMutation.isError ? (
              <p className="text-destructive text-sm" role="alert">
                {getCheckoutErrorMessage(placeOrderMutation.error)}
              </p>
            ) : null}
          </div>
        );
      default:
        return null;
    }
  };

  const orderSummary = <OrderSummarySidebar cart={cart} />;
  const mobileSummary = (
    <OrderSummarySidebar cart={cart} collapsible defaultExpanded={false} />
  );

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={(event) => event.preventDefault()}
        noValidate
        className="space-y-8"
      >
        <CheckoutStepper
          currentStep={currentStep}
          completedSteps={completedSteps}
        />

        <CheckoutLayout
          sidebar={orderSummary}
          mobileSummary={mobileSummary}
        >
          <div
            className={cn(
              "transition-all duration-200 ease-out",
              isTransitioning
                ? "translate-y-1 opacity-0"
                : "translate-y-0 opacity-100",
            )}
            aria-live="polite"
          >
            {renderStep()}
          </div>

          <CheckoutButtons
            showBack={currentStepIndex > 0}
            onBack={goToPreviousStep}
            onContinue={() => void goToNextStep()}
            continueLabel={
              isPaymentStep ? CHECKOUT_LABELS.placeOrder : CHECKOUT_LABELS.continue
            }
            isContinueLoading={placeOrderMutation.isPending}
          />
        </CheckoutLayout>
      </form>
    </FormProvider>
  );
}

export { CheckoutPageContent };
