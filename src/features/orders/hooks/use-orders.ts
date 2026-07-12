"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";

import {
  ORDERS_QUERY_KEYS,
  ORDERS_QUERY_RETRY_COUNT,
  ORDERS_QUERY_STALE_TIME_MS,
} from "@/features/orders/constants";
import { ordersService } from "@/features/orders/services";
import type { OrderListParams } from "@/features/orders/types";
import { isOrderNotFoundError } from "@/features/orders/utils/order-errors";
import { isUnauthorizedError } from "@/shared/api/errors";

type UseOrdersOptions = {
  enabled?: boolean;
};

type UseOrderOptions = {
  enabled?: boolean;
};

export function useOrders(
  params: OrderListParams,
  options: UseOrdersOptions = {},
) {
  const { enabled = true } = options;

  return useQuery({
    queryKey: ORDERS_QUERY_KEYS.list(params),
    queryFn: () => ordersService.getOrders(params),
    enabled,
    staleTime: ORDERS_QUERY_STALE_TIME_MS,
    retry: (failureCount, error) => {
      if (isUnauthorizedError(error)) {
        return false;
      }

      return failureCount < ORDERS_QUERY_RETRY_COUNT;
    },
    placeholderData: keepPreviousData,
  });
}

export function useOrder(id: string, options: UseOrderOptions = {}) {
  const { enabled = true } = options;

  return useQuery({
    queryKey: ORDERS_QUERY_KEYS.detail(id),
    queryFn: () => ordersService.getOrderById(id),
    enabled: enabled && id.length > 0,
    staleTime: ORDERS_QUERY_STALE_TIME_MS,
    retry: (failureCount, error) => {
      if (isUnauthorizedError(error) || isOrderNotFoundError(error)) {
        return false;
      }

      return failureCount < ORDERS_QUERY_RETRY_COUNT;
    },
  });
}
