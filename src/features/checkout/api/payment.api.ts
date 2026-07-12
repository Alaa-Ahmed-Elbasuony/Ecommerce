import { CART_MOCK_COUPONS } from "@/features/cart/constants";
import { resolveCouponDiscount } from "@/features/cart/utils";
import type { CheckoutFormValues } from "@/features/checkout/schemas";
import { CHECKOUT_MOCK_NETWORK_DELAY_MS } from "@/features/checkout/constants";
import { CheckoutBusinessError } from "@/features/checkout/utils/checkout-errors";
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
  /** Used by the mock client to compute percentage discounts. Ignored by HTTP. */
  subtotal?: number;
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
      data: { code: payload.code },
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

    const code = payload.code.trim().toUpperCase();

    if (!code) {
      throw new CheckoutBusinessError(
        "invalid_coupon",
        "Please enter a coupon code.",
      );
    }

    if (!(code in CART_MOCK_COUPONS)) {
      throw new CheckoutBusinessError(
        "invalid_coupon",
        "This coupon code is not valid.",
      );
    }

    const { discount } = resolveCouponDiscount(payload.subtotal ?? 0, code);

    return {
      code,
      discount,
      message: "Coupon applied successfully",
    };
  }
}

export const paymentApi =
  process.env.NEXT_PUBLIC_CHECKOUT_DATA_SOURCE === "http"
    ? new HttpPaymentApi()
    : new MockPaymentApi();
