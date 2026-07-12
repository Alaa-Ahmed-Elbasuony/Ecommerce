import type {
  CheckoutFormValues,
  CheckoutSummaryApiResponse,
  PlaceOrderApiResponse,
} from "@/features/checkout/schemas";

export type CheckoutSummaryRequestApiDto = CheckoutFormValues;
export type PlaceOrderRequestApiDto = CheckoutFormValues;
export type { CheckoutSummaryApiResponse, PlaceOrderApiResponse };
