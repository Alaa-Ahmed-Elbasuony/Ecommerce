import {
  ORDERS_DEFAULT_LIMIT,
  ORDERS_DEFAULT_PAGE,
  ORDERS_URL_PARAMS,
} from "@/features/orders/constants";
import { orderListParamsSchema } from "@/features/orders/schemas";
import type { OrderListParams } from "@/features/orders/types";

type SearchParamsInput = Record<string, string | string[] | undefined>;

function getSingleParam(
  params: SearchParamsInput,
  key: string,
): string | undefined {
  const value = params[key];

  if (Array.isArray(value)) {
    return value[0];
  }

  return value;
}

export function parseOrderListParams(
  searchParams: SearchParamsInput,
): OrderListParams {
  const parsed = orderListParamsSchema.safeParse({
    page: getSingleParam(searchParams, ORDERS_URL_PARAMS.page),
    limit: getSingleParam(searchParams, ORDERS_URL_PARAMS.limit),
  });

  if (parsed.success) {
    return parsed.data;
  }

  return {
    page: ORDERS_DEFAULT_PAGE,
    limit: ORDERS_DEFAULT_LIMIT,
  };
}
