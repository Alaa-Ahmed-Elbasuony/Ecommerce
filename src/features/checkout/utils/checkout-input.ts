import type { CheckoutFormValues } from "@/features/checkout/schemas";

export function createCheckoutInputHash(input: CheckoutFormValues): string {
  return JSON.stringify({
    deliveryMethodId: input.deliveryMethodId,
    paymentMethodId: input.paymentMethodId,
    sameAsShipping: input.sameAsShipping,
    shippingAddress: input.shippingAddress,
    billingAddress: input.sameAsShipping
      ? input.shippingAddress
      : input.billingAddress,
  });
}

export function normalizeCheckoutInput(
  input: CheckoutFormValues,
): CheckoutFormValues {
  if (!input.sameAsShipping) {
    return input;
  }

  return {
    ...input,
    billingAddress: { ...input.shippingAddress },
  };
}
