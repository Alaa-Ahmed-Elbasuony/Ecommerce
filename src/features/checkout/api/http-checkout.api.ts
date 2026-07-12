import type {
  CheckoutSummaryRequestApiDto,
  CheckoutSummaryApiResponse,
  PlaceOrderRequestApiDto,
  PlaceOrderApiResponse,
} from "@/features/checkout/api/checkout-api.types";
import { apiRequest } from "@/shared/api/client/api-request";
import { CHECKOUT_ENDPOINTS } from "@/shared/api/endpoints/checkout.endpoints";

export class HttpCheckoutApi {
  async getCheckoutSummary(
    payload: CheckoutSummaryRequestApiDto,
    signal?: AbortSignal,
  ): Promise<CheckoutSummaryApiResponse> {
    return apiRequest<CheckoutSummaryApiResponse>({
      method: "GET",
      url: CHECKOUT_ENDPOINTS.summary,
      params: {
        deliveryMethodId: payload.deliveryMethodId,
        paymentMethodId: payload.paymentMethodId,
        sameAsShipping: payload.sameAsShipping,
      },
      config: { signal },
    });
  }

  async placeOrder(
    payload: PlaceOrderRequestApiDto,
    signal?: AbortSignal,
  ): Promise<PlaceOrderApiResponse> {
    return apiRequest<PlaceOrderApiResponse>({
      method: "POST",
      url: CHECKOUT_ENDPOINTS.placeOrder,
      data: payload,
      config: { signal },
    });
  }
}
