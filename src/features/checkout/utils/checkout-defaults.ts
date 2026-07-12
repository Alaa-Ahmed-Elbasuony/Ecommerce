import type { CheckoutFormValues } from "@/features/checkout/schemas";

const emptyAddress = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  addressLine1: "",
  addressLine2: "",
  city: "",
  state: "",
  postalCode: "",
  country: "",
};

export const checkoutDefaultValues: CheckoutFormValues = {
  shippingAddress: { ...emptyAddress },
  billingAddress: { ...emptyAddress },
  sameAsShipping: true,
  deliveryMethodId: "standard",
  paymentMethodId: "card",
};

type PartialCheckoutFormValues = {
  shippingAddress?: Partial<CheckoutFormValues["shippingAddress"]>;
  billingAddress?: Partial<CheckoutFormValues["billingAddress"]>;
  sameAsShipping?: boolean;
  deliveryMethodId?: string;
  paymentMethodId?: string;
};

export function resolveCheckoutFormValues(
  values: PartialCheckoutFormValues | undefined,
): CheckoutFormValues {
  return {
    shippingAddress: {
      ...checkoutDefaultValues.shippingAddress,
      ...values?.shippingAddress,
    },
    billingAddress: {
      ...checkoutDefaultValues.billingAddress,
      ...values?.billingAddress,
    },
    sameAsShipping: values?.sameAsShipping ?? true,
    deliveryMethodId: values?.deliveryMethodId ?? "standard",
    paymentMethodId: values?.paymentMethodId ?? "card",
  };
}
