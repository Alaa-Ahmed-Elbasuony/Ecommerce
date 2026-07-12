import type { CurrencyCode } from "@/features/products/types";

export type CheckoutAddress = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state?: string;
  postalCode: string;
  country: string;
};

export type DeliveryMethodId = "standard" | "express" | string;

export type PaymentMethodId = "card" | "paypal" | "cod" | string;

export type CheckoutSummaryItem = {
  id: string;
  productId: string;
  title: string;
  thumbnail: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  color?: string;
  size?: string;
};

export type CheckoutSummary = {
  items: CheckoutSummaryItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
  currency: CurrencyCode;
  deliveryMethodId: DeliveryMethodId;
  paymentMethodId: PaymentMethodId;
};

export type CheckoutInput = {
  shippingAddress: CheckoutAddress;
  billingAddress: CheckoutAddress;
  sameAsShipping: boolean;
  deliveryMethodId: DeliveryMethodId;
  paymentMethodId: PaymentMethodId;
  paymentDetails: {
    cardholderName: string;
    cardNumber: string;
    expiry: string;
    cvv: string;
  };
};

export type PlaceOrderInput = CheckoutInput;

export type PlaceOrderResult = {
  orderId: string;
  status: "placed";
  placedAt: string;
  message: string;
  estimatedDelivery?: string;
};

export type CheckoutMutationContext = {
  previousSummary: CheckoutSummary | undefined;
};

export type AppliedCoupon = {
  code: string;
  discount: number;
  message: string;
};
