import { HttpCheckoutApi } from "@/features/checkout/api/http-checkout.api";
import {
  checkoutSummaryApiResponseSchema,
  placeOrderApiResponseSchema,
  type CheckoutFormValues,
} from "@/features/checkout/schemas";
import type {
  CheckoutSummary,
  PlaceOrderInput,
  PlaceOrderResult,
} from "@/features/checkout/types";

export interface CheckoutRepository {
  getCheckoutSummary(input: CheckoutFormValues): Promise<CheckoutSummary>;
  placeOrder(input: PlaceOrderInput): Promise<PlaceOrderResult>;
}

function mapSummaryResponse(
  validated: ReturnType<typeof checkoutSummaryApiResponseSchema.parse>,
): CheckoutSummary {
  return {
    items: validated.items.map((item) => ({
      id: item.id,
      productId: item.productId,
      title: item.title,
      thumbnail: item.thumbnail,
      quantity: item.quantity,
      unitPrice: item.unitPrice,
      totalPrice: item.totalPrice,
    })),
    subtotal: validated.subtotal,
    discount: validated.discount,
    shipping: validated.shipping,
    tax: validated.tax,
    total: validated.total,
    currency: validated.currency,
    deliveryMethodId: validated.deliveryMethodId,
    paymentMethodId: validated.paymentMethodId,
  };
}

export class HttpCheckoutRepository implements CheckoutRepository {
  constructor(
    private readonly api: HttpCheckoutApi = new HttpCheckoutApi(),
  ) {}

  async getCheckoutSummary(input: CheckoutFormValues): Promise<CheckoutSummary> {
    const response = await this.api.getCheckoutSummary(input);
    return mapSummaryResponse(checkoutSummaryApiResponseSchema.parse(response));
  }

  async placeOrder(input: PlaceOrderInput): Promise<PlaceOrderResult> {
    const response = await this.api.placeOrder(input);
    const validated = placeOrderApiResponseSchema.parse(response);

    return {
      orderId: validated.orderId,
      status: validated.status,
      placedAt: validated.placedAt,
      message: validated.message,
    };
  }
}
