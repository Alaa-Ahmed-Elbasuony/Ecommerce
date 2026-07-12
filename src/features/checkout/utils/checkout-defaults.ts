import type { CheckoutFormValues } from "@/features/checkout/schemas";

const emptyAddress = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  country: "",
  state: "",
  city: "",
  postalCode: "",
  addressLine1: "",
  addressLine2: "",
};

const emptyPaymentDetails = {
  cardholderName: "",
  cardNumber: "",
  expiry: "",
  cvv: "",
};

export const checkoutDefaultValues: CheckoutFormValues = {
  shippingAddress: { ...emptyAddress },
  billingAddress: { ...emptyAddress },
  sameAsShipping: true,
  deliveryMethodId: "standard",
  paymentMethodId: "card",
  paymentDetails: { ...emptyPaymentDetails },
};

type PartialCheckoutFormValues = {
  shippingAddress?: Partial<CheckoutFormValues["shippingAddress"]>;
  billingAddress?: Partial<CheckoutFormValues["billingAddress"]>;
  sameAsShipping?: boolean;
  deliveryMethodId?: string;
  paymentMethodId?: string;
  paymentDetails?: Partial<CheckoutFormValues["paymentDetails"]>;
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
    paymentDetails: {
      ...checkoutDefaultValues.paymentDetails,
      ...values?.paymentDetails,
    },
  };
}
