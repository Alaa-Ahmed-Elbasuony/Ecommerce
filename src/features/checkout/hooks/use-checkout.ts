"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { CART_QUERY_KEYS } from "@/features/cart/constants";
import {
  CHECKOUT_MUTATION_KEYS,
  CHECKOUT_QUERY_KEYS,
  CHECKOUT_QUERY_RETRY_COUNT,
  CHECKOUT_QUERY_STALE_TIME_MS,
} from "@/features/checkout/constants";
import { ORDERS_QUERY_KEYS } from "@/features/orders/constants";
import { checkoutService } from "@/features/checkout/services";
import type { CheckoutFormValues } from "@/features/checkout/schemas";
import type { PlaceOrderResult } from "@/features/checkout/types";
import { createCheckoutInputHash } from "@/features/checkout/utils";
import { isUnauthorizedError } from "@/shared/api/errors";

type UseCheckoutSummaryOptions = {
  input: CheckoutFormValues;
  enabled?: boolean;
};

export function useCheckoutSummary({
  input,
  enabled = true,
}: UseCheckoutSummaryOptions) {
  const inputHash = createCheckoutInputHash(input);

  return useQuery({
    queryKey: CHECKOUT_QUERY_KEYS.summary(inputHash),
    queryFn: () => checkoutService.getCheckoutSummary(input),
    enabled,
    staleTime: CHECKOUT_QUERY_STALE_TIME_MS,
    retry: (failureCount, error) => {
      if (isUnauthorizedError(error)) {
        return false;
      }

      return failureCount < CHECKOUT_QUERY_RETRY_COUNT;
    },
  });
}

export function usePlaceOrder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: CHECKOUT_MUTATION_KEYS.placeOrder(),
    mutationFn: (input: CheckoutFormValues): Promise<PlaceOrderResult> =>
      checkoutService.placeOrder(input),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: CART_QUERY_KEYS.all });
      void queryClient.invalidateQueries({ queryKey: CHECKOUT_QUERY_KEYS.all });
      void queryClient.invalidateQueries({ queryKey: ORDERS_QUERY_KEYS.all });
    },
  });
}
