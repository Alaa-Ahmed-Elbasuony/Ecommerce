import { cartService } from "@/features/cart/services/cart.service";
import { isCartBusinessError } from "@/features/cart/utils";
import { paymentApi } from "@/features/checkout/api/payment.api";
import { DELIVERY_METHODS, PAYMENT_METHODS } from "@/features/checkout/constants";
import { checkoutRepository } from "@/features/checkout/repository";
import {
  checkoutFormSchema,
  deliveryMethodIdSchema,
  paymentMethodIdSchema,
  type CheckoutFormValues,
} from "@/features/checkout/schemas";
import type {
  AppliedCoupon,
  CheckoutSummary,
  PlaceOrderInput,
  PlaceOrderResult,
} from "@/features/checkout/types";
import { CheckoutBusinessError } from "@/features/checkout/utils/checkout-errors";
import { normalizeCheckoutInput } from "@/features/checkout/utils/checkout-input";
import { isApiError } from "@/shared/api/errors";

export class CheckoutService {
  constructor(
    private readonly repository = checkoutRepository,
  ) {}

  async getCheckoutSummary(input: CheckoutFormValues): Promise<CheckoutSummary> {
    const validated = this.validateCheckoutInput(input);
    return this.repository.getCheckoutSummary(validated);
  }

  async placeOrder(input: PlaceOrderInput): Promise<PlaceOrderResult> {
    const validated = this.validateCheckoutInput(input);

    try {
      const summary = await this.repository.getCheckoutSummary(validated);

      if (validated.paymentMethodId !== "cod") {
        await paymentApi.processPayment({
          paymentMethodId: validated.paymentMethodId,
          paymentDetails: validated.paymentDetails,
          amount: summary.total,
          currency: summary.currency,
        });
      }

      return await this.repository.placeOrder(validated);
    } catch (error) {
      if (error instanceof CheckoutBusinessError) {
        throw error;
      }

      throw new CheckoutBusinessError(
        "placement_failed",
        "Unable to place your order right now. Please try again.",
      );
    }
  }

  /**
   * Validates via POST /coupon (paymentApi), then syncs the cart so
   * order summary totals update without a page refresh.
   */
  async applyCoupon(code: string): Promise<AppliedCoupon> {
    try {
      const updatedCart = await cartService.applyCoupon(code);

      if (!updatedCart.coupon) {
        throw new CheckoutBusinessError(
          "invalid_coupon",
          "Unable to apply coupon",
        );
      }

      return {
        code: updatedCart.coupon.code,
        discount: updatedCart.discount,
        message: "Coupon applied successfully",
      };
    } catch (error) {
      this.rethrowCouponError(error);
    }
  }

  async removeCoupon(): Promise<void> {
    try {
      await cartService.removeCoupon();
    } catch (error) {
      this.rethrowCouponError(error);
    }
  }

  validateCheckoutInput(input: CheckoutFormValues): CheckoutFormValues {
    const parsed = checkoutFormSchema.parse(input);
    this.assertSupportedDeliveryMethod(parsed.deliveryMethodId);
    this.assertSupportedPaymentMethod(parsed.paymentMethodId);

    return normalizeCheckoutInput(parsed);
  }

  private rethrowCouponError(error: unknown): never {
    if (error instanceof CheckoutBusinessError || isCartBusinessError(error)) {
      throw error;
    }

    if (isApiError(error) && (error.kind === "network" || error.kind === "timeout")) {
      throw new CheckoutBusinessError(
        "invalid_coupon",
        "We couldn't reach the server to validate your coupon. Please check your connection and try again.",
      );
    }

    if (isApiError(error)) {
      throw new CheckoutBusinessError(
        "invalid_coupon",
        error.message || "Unable to apply coupon",
      );
    }

    if (error instanceof Error && error.message.length > 0) {
      throw new CheckoutBusinessError("invalid_coupon", error.message);
    }

    throw new CheckoutBusinessError(
      "invalid_coupon",
      "Unable to apply coupon",
    );
  }

  private assertSupportedDeliveryMethod(deliveryMethodId: string) {
    const validatedId = deliveryMethodIdSchema.parse(deliveryMethodId);
    const isSupported = DELIVERY_METHODS.some(
      (method) => method.id === validatedId,
    );

    if (!isSupported) {
      throw new CheckoutBusinessError(
        "invalid_checkout",
        "Selected delivery method is not available.",
      );
    }
  }

  private assertSupportedPaymentMethod(paymentMethodId: string) {
    const validatedId = paymentMethodIdSchema.parse(paymentMethodId);
    const isSupported = PAYMENT_METHODS.some(
      (method) => method.id === validatedId,
    );

    if (!isSupported) {
      throw new CheckoutBusinessError(
        "invalid_checkout",
        "Selected payment method is not available.",
      );
    }
  }
}

export const checkoutService = new CheckoutService();
