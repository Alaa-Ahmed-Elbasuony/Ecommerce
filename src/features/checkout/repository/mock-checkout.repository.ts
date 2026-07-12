import {
  CHECKOUT_MOCK_NETWORK_DELAY_MS,
  DELIVERY_METHODS,
} from "@/features/checkout/constants";
import type { CheckoutRepository } from "@/features/checkout/repository/checkout.repository";
import type { CheckoutFormValues } from "@/features/checkout/schemas";
import type {
  CheckoutSummary,
  PlaceOrderInput,
  PlaceOrderResult,
} from "@/features/checkout/types";
import { CheckoutBusinessError } from "@/features/checkout/utils/checkout-errors";
import { cartService } from "@/features/cart/services";
import {
  CART_MOCK_TAX_RATE,
} from "@/features/cart/constants";
import { appendMockOrder } from "@/features/orders/repository/mock-orders.repository";
import { createOrderFromProductIds } from "@/features/orders/repository/mock-orders.data";
import { mockNetworkDelay } from "@/shared/utils/mock-delay";

function resolveDeliveryAmount(deliveryMethodId: string): number {
  const method = DELIVERY_METHODS.find((entry) => entry.id === deliveryMethodId);
  return method?.amount ?? DELIVERY_METHODS[0].amount;
}

export class MockCheckoutRepository implements CheckoutRepository {
  async getCheckoutSummary(input: CheckoutFormValues): Promise<CheckoutSummary> {
    await mockNetworkDelay(CHECKOUT_MOCK_NETWORK_DELAY_MS);

    const cart = await cartService.getCart();

    if (cart.items.length === 0) {
      throw new CheckoutBusinessError(
        "empty_cart",
        "Your cart is empty. Add items before checkout.",
      );
    }

    const shipping = resolveDeliveryAmount(input.deliveryMethodId);
    const discountedSubtotal = Math.max(cart.subtotal - cart.discount, 0);
    const tax = Math.round(discountedSubtotal * CART_MOCK_TAX_RATE * 100) / 100;
    const total =
      Math.round((discountedSubtotal + shipping + tax) * 100) / 100;

    return {
      items: cart.items.map((item) => ({
        id: item.id,
        productId: item.productId,
        title: item.title,
        thumbnail: item.thumbnail,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        totalPrice: item.totalPrice,
        color: item.color,
        size: item.size,
      })),
      subtotal: cart.subtotal,
      discount: cart.discount,
      shipping,
      tax,
      total,
      currency: cart.currency,
      deliveryMethodId: input.deliveryMethodId,
      paymentMethodId: input.paymentMethodId,
    };
  }

  async placeOrder(input: PlaceOrderInput): Promise<PlaceOrderResult> {
    await mockNetworkDelay(CHECKOUT_MOCK_NETWORK_DELAY_MS);

    const summary = await this.getCheckoutSummary(input);
    await cartService.clearCart();

    const orderId = `ORD-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
    const placedOrder = createOrderFromProductIds(
      orderId,
      summary.items.map((item) => ({
        productId: item.productId,
        quantity: item.quantity,
      })),
      {
        subtotal: summary.subtotal,
        discount: summary.discount,
        shipping: summary.shipping,
        tax: summary.tax,
        total: summary.total,
        currency: summary.currency,
      },
    );

    appendMockOrder(placedOrder);

    const deliveryMethod = DELIVERY_METHODS.find(
      (entry) => entry.id === input.deliveryMethodId,
    );
    const estimatedDays = deliveryMethod?.estimatedDays ?? 5;
    const estimatedDelivery = new Date(
      Date.now() + estimatedDays * 24 * 60 * 60 * 1000,
    ).toLocaleDateString(undefined, {
      weekday: "long",
      month: "long",
      day: "numeric",
    });

    return {
      orderId,
      status: "placed",
      placedAt: placedOrder.createdAt,
      message: `Order placed successfully for ${summary.total.toFixed(2)} ${summary.currency}.`,
      estimatedDelivery,
    };
  }
}
