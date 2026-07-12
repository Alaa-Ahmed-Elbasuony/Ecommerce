import { DELIVERY_METHODS, PAYMENT_METHODS } from "@/features/checkout/constants";
import { paymentApi } from "@/features/checkout/api/payment.api";
import { checkoutRepository } from "@/features/checkout/repository";
import {
  checkoutFormSchema,
  deliveryMethodIdSchema,
  paymentMethodIdSchema,
  type CheckoutFormValues,
} from "@/features/checkout/schemas";
import type {
  CheckoutSummary,
  PlaceOrderInput,
  PlaceOrderResult,
} from "@/features/checkout/types";
import { CheckoutBusinessError } from "@/features/checkout/utils/checkout-errors";
import { normalizeCheckoutInput } from "@/features/checkout/utils/checkout-input";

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

  validateCheckoutInput(input: CheckoutFormValues): CheckoutFormValues {
    const parsed = checkoutFormSchema.parse(input);
    this.assertSupportedDeliveryMethod(parsed.deliveryMethodId);
    this.assertSupportedPaymentMethod(parsed.paymentMethodId);

    return normalizeCheckoutInput(parsed);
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
