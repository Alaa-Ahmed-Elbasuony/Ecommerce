"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { cartService } from "@/features/cart/services/cart.service";
import { setCartSnapshot } from "@/features/cart/utils";
import {
  CHECKOUT_MUTATION_KEYS,
  CHECKOUT_QUERY_KEYS,
} from "@/features/checkout/constants";
import { checkoutService } from "@/features/checkout/services";
import { useCheckoutStore } from "@/features/checkout/store";
import type { AppliedCoupon } from "@/features/checkout/types";
import { CheckoutBusinessError } from "@/features/checkout/utils";

export function useApplyCheckoutCoupon() {
  const queryClient = useQueryClient();
  const setAppliedCoupon = useCheckoutStore((state) => state.setAppliedCoupon);
  const appliedCoupon = useCheckoutStore((state) => state.appliedCoupon);

  return useMutation({
    mutationKey: CHECKOUT_MUTATION_KEYS.applyCoupon(),
    mutationFn: async (code: string): Promise<AppliedCoupon> => {
      const normalizedCode = code.trim().toUpperCase();

      if (appliedCoupon?.code === normalizedCode) {
        throw new CheckoutBusinessError(
          "invalid_coupon",
          "This coupon is already applied.",
        );
      }

      return checkoutService.applyCoupon(normalizedCode);
    },
    onSuccess: async (coupon) => {
      const cart = await cartService.getCart();
      setCartSnapshot(queryClient, cart);
      setAppliedCoupon(coupon);
      void queryClient.invalidateQueries({ queryKey: CHECKOUT_QUERY_KEYS.all });
    },
  });
}

export function useRemoveCheckoutCoupon() {
  const queryClient = useQueryClient();
  const clearAppliedCoupon = useCheckoutStore(
    (state) => state.clearAppliedCoupon,
  );

  return useMutation({
    mutationKey: CHECKOUT_MUTATION_KEYS.removeCoupon(),
    mutationFn: () => checkoutService.removeCoupon(),
    onSuccess: async () => {
      const cart = await cartService.getCart();
      setCartSnapshot(queryClient, cart);
      clearAppliedCoupon();
      void queryClient.invalidateQueries({ queryKey: CHECKOUT_QUERY_KEYS.all });
    },
  });
}
