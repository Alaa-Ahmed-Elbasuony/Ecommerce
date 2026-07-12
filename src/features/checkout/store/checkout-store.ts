"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

import {
  CHECKOUT_STEPS,
  normalizeCheckoutStep,
  type CheckoutStepId,
} from "@/features/checkout/constants";
import type { CheckoutFormValues } from "@/features/checkout/schemas";
import type { AppliedCoupon, PlaceOrderResult } from "@/features/checkout/types";
import { checkoutDefaultValues } from "@/features/checkout/utils/checkout-defaults";

export const CHECKOUT_STORAGE_KEY = "ecommerce:checkout";

type CheckoutStoreState = {
  currentStep: CheckoutStepId;
  formValues: CheckoutFormValues;
  completedSteps: CheckoutStepId[];
  lastOrderResult: PlaceOrderResult | null;
  appliedCoupon: AppliedCoupon | null;
  setCurrentStep: (step: CheckoutStepId) => void;
  markStepComplete: (step: CheckoutStepId) => void;
  setFormValues: (values: Partial<CheckoutFormValues>) => void;
  setAppliedCoupon: (coupon: AppliedCoupon | null) => void;
  clearAppliedCoupon: () => void;
  resetCheckout: () => void;
  setLastOrderResult: (result: PlaceOrderResult | null) => void;
};

const initialState = {
  currentStep: "shipping" as CheckoutStepId,
  formValues: checkoutDefaultValues,
  completedSteps: [] as CheckoutStepId[],
  lastOrderResult: null as PlaceOrderResult | null,
  appliedCoupon: null as AppliedCoupon | null,
};

export const useCheckoutStore = create<CheckoutStoreState>()(
  persist(
    (set, get) => ({
      ...initialState,
      setCurrentStep: (step) => set({ currentStep: step }),
      markStepComplete: (step) => {
        const { completedSteps } = get();

        if (completedSteps.includes(step)) {
          return;
        }

        set({ completedSteps: [...completedSteps, step] });
      },
      setFormValues: (values) =>
        set((state) => ({
          formValues: {
            ...state.formValues,
            ...values,
            shippingAddress: {
              ...state.formValues.shippingAddress,
              ...values.shippingAddress,
            },
            billingAddress: {
              ...state.formValues.billingAddress,
              ...values.billingAddress,
            },
            paymentDetails: values.paymentDetails
              ? {
                  ...state.formValues.paymentDetails,
                  ...values.paymentDetails,
                }
              : state.formValues.paymentDetails,
          },
        })),
      setAppliedCoupon: (coupon) => set({ appliedCoupon: coupon }),
      clearAppliedCoupon: () => set({ appliedCoupon: null }),
      resetCheckout: () =>
        set({
          currentStep: "shipping",
          formValues: checkoutDefaultValues,
          completedSteps: [],
          appliedCoupon: null,
        }),
      setLastOrderResult: (result) => set({ lastOrderResult: result }),
    }),
    {
      name: CHECKOUT_STORAGE_KEY,
      partialize: (state) => ({
        currentStep: state.currentStep,
        formValues: state.formValues,
        completedSteps: state.completedSteps,
        appliedCoupon: state.appliedCoupon,
      }),
      merge: (persistedState, currentState) => {
        const persisted = persistedState as Partial<CheckoutStoreState> | undefined;

        if (!persisted) {
          return currentState;
        }

        const normalizedStep = normalizeCheckoutStep(
          persisted.currentStep ?? currentState.currentStep,
        );
        const normalizedCompleted = (persisted.completedSteps ?? []).map(
          (step) => normalizeCheckoutStep(step),
        );
        const uniqueCompleted = CHECKOUT_STEPS.filter((step) =>
          normalizedCompleted.includes(step),
        );

        return {
          ...currentState,
          ...persisted,
          currentStep: normalizedStep,
          completedSteps: uniqueCompleted,
          appliedCoupon: persisted.appliedCoupon ?? null,
          formValues: {
            ...currentState.formValues,
            ...persisted.formValues,
          },
        };
      },
    },
  ),
);

export function getStepIndex(step: CheckoutStepId): number {
  return CHECKOUT_STEPS.indexOf(step);
}

export function isStepComplete(
  step: CheckoutStepId,
  completedSteps: CheckoutStepId[],
): boolean {
  return completedSteps.includes(step);
}
