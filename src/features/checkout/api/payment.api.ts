import type { CheckoutFormValues } from "@/features/checkout/schemas";
import { CHECKOUT_MOCK_NETWORK_DELAY_MS } from "@/features/checkout/constants";
import { apiRequest } from "@/shared/api/client/api-request";
import { CHECKOUT_ENDPOINTS } from "@/shared/api/endpoints/checkout.endpoints";
import { mockNetworkDelay } from "@/shared/utils/mock-delay";

export type ProcessPaymentInput = {
  paymentMethodId: string;
  paymentDetails: CheckoutFormValues["paymentDetails"];
  amount: number;
  currency: string;
};

export type ProcessPaymentResult = {
  transactionId: string;
  status: "authorized" | "pending";
  message: string;
};

export type ApplyCouponInput = {
  code: string;
};

export type ApplyCouponResult = {
  code: string;
  discount: number;
  message: string;
};

export class HttpPaymentApi {
  async processPayment(
    payload: ProcessPaymentInput,
    signal?: AbortSignal,
  ): Promise<ProcessPaymentResult> {
    return apiRequest<ProcessPaymentResult>({
      method: "POST",
      url: CHECKOUT_ENDPOINTS.payment,
      data: payload,
      config: { signal },
    });
  }

  async applyCoupon(
    payload: ApplyCouponInput,
    signal?: AbortSignal,
  ): Promise<ApplyCouponResult> {
    return apiRequest<ApplyCouponResult>({
      method: "POST",
      url: CHECKOUT_ENDPOINTS.coupon,
      data: payload,
      config: { signal },
    });
  }
}

export class MockPaymentApi {
  async processPayment(
    payload: ProcessPaymentInput,
  ): Promise<ProcessPaymentResult> {
    await mockNetworkDelay(CHECKOUT_MOCK_NETWORK_DELAY_MS);

    if (payload.paymentMethodId === "card") {
      const digits = payload.paymentDetails.cardNumber.replace(/\D/g, "");

      if (digits.length < 13) {
        throw new Error("Invalid card number");
      }
    }

    return {
      transactionId: `TXN-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
      status: payload.paymentMethodId === "cod" ? "pending" : "authorized",
      message: "Payment processed successfully",
    };
  }

  async applyCoupon(payload: ApplyCouponInput): Promise<ApplyCouponResult> {
    await mockNetworkDelay(CHECKOUT_MOCK_NETWORK_DELAY_MS);

    return {
      code: payload.code.toUpperCase(),
      discount: 0,
      message: "Coupon validated",
    };
  }
}

export const paymentApi =
  process.env.NEXT_PUBLIC_CHECKOUT_DATA_SOURCE === "http"
    ? new HttpPaymentApi()
    : new MockPaymentApi();
