"use client";

import { useEffect } from "react";
import type { UseFormReturn } from "react-hook-form";

import type { CheckoutFormValues } from "@/features/checkout/schemas";
import { useCheckoutStore } from "@/features/checkout/store/checkout-store";

export function useCheckoutPersistence(
  methods: UseFormReturn<CheckoutFormValues>,
): void {
  const formValues = useCheckoutStore((state) => state.formValues);
  const setFormValues = useCheckoutStore((state) => state.setFormValues);

  useEffect(() => {
    methods.reset(formValues, { keepDefaultValues: false });
    // Hydrate form once from persisted store on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const subscription = methods.watch((values) => {
      setFormValues(values as Partial<CheckoutFormValues>);
    });

    return () => subscription.unsubscribe();
  }, [methods, setFormValues]);
}

export function usePreventAccidentalRefresh(enabled: boolean): void {
  useEffect(() => {
    if (!enabled) {
      return;
    }

    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = "";
    };

    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, [enabled]);
}
