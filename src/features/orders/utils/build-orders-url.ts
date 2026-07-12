import {
  ORDERS_DEFAULT_LIMIT,
  ORDERS_DEFAULT_PAGE,
  ORDERS_ROUTES,
  ORDERS_URL_PARAMS,
} from "@/features/orders/constants";
import type { OrderListParams } from "@/features/orders/types";

function appendIfDefined(
  params: URLSearchParams,
  key: string,
  value: string | number | undefined,
) {
  if (value === undefined || value === "") {
    return;
  }

  params.set(key, String(value));
}

export function buildOrderListParams(
  current: OrderListParams,
  updates: Partial<OrderListParams> = {},
): URLSearchParams {
  const next: OrderListParams = {
    ...current,
    ...updates,
  };

  const params = new URLSearchParams();

  if (next.page !== ORDERS_DEFAULT_PAGE) {
    appendIfDefined(params, ORDERS_URL_PARAMS.page, next.page);
  }

  if (next.limit !== ORDERS_DEFAULT_LIMIT) {
    appendIfDefined(params, ORDERS_URL_PARAMS.limit, next.limit);
  }

  return params;
}

export function buildOrdersListUrl(
  current: OrderListParams,
  updates: Partial<OrderListParams> = {},
): string {
  const params = buildOrderListParams(current, updates);
  const queryString = params.toString();

  return queryString
    ? `${ORDERS_ROUTES.list}?${queryString}`
    : ORDERS_ROUTES.list;
}
