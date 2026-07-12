export const CHECKOUT_ROUTES = {
  checkout: "/checkout",
  success: "/checkout/success",
} as const;

export const CHECKOUT_QUERY_KEYS = {
  all: ["checkout"] as const,
  summary: (inputHash: string) =>
    [...CHECKOUT_QUERY_KEYS.all, "summary", inputHash] as const,
} as const;

export const CHECKOUT_MUTATION_KEYS = {
  placeOrder: () => [...CHECKOUT_QUERY_KEYS.all, "place-order"] as const,
  applyCoupon: () => [...CHECKOUT_QUERY_KEYS.all, "apply-coupon"] as const,
  removeCoupon: () => [...CHECKOUT_QUERY_KEYS.all, "remove-coupon"] as const,
} as const;

export const CHECKOUT_QUERY_STALE_TIME_MS = 30_000;
export const CHECKOUT_QUERY_RETRY_COUNT = 2;
export const CHECKOUT_MOCK_NETWORK_DELAY_MS = 400;

export const CHECKOUT_STEPS = ["shipping", "payment"] as const;

export type CheckoutStepId = (typeof CHECKOUT_STEPS)[number];

/** @deprecated Legacy step ids kept for persisted-state migration only */
export const LEGACY_CHECKOUT_STEPS = ["billing", "review"] as const;

export const CHECKOUT_STEP_LABELS: Record<CheckoutStepId, string> = {
  shipping: "Shipping",
  payment: "Payment & review",
};

export function normalizeCheckoutStep(step: string): CheckoutStepId {
  if (step === "shipping" || step === "payment") {
    return step;
  }

  if (step === "billing") {
    return "shipping";
  }

  if (step === "review") {
    return "payment";
  }

  return "shipping";
}

export const DELIVERY_METHODS = [
  {
    id: "standard",
    label: "Standard delivery",
    description: "Delivery in 5-7 business days",
    amount: 9.99,
    estimatedDays: 5,
  },
  {
    id: "express",
    label: "Express delivery",
    description: "Delivery in 2-3 business days",
    amount: 19.99,
    estimatedDays: 2,
  },
] as const;

export const PAYMENT_METHODS = [
  {
    id: "card",
    label: "Credit or debit card",
    description: "Architecture placeholder — no real payment processing",
  },
  {
    id: "paypal",
    label: "PayPal",
    description: "Architecture placeholder — no real payment processing",
  },
  {
    id: "cod",
    label: "Cash on delivery",
    description: "Pay when your order arrives",
  },
] as const;

export const CHECKOUT_LABELS = {
  pageTitle: "Checkout",
  pageDescription: "Complete your purchase securely.",
  shippingTitle: "Shipping information",
  shippingStepDescription: "Where should we send your order?",
  billingTitle: "Billing address",
  sameAsShipping: "Billing address is the same as shipping",
  deliveryTitle: "Delivery method",
  paymentTitle: "Payment method",
  paymentStepDescription: "Choose how you'd like to pay.",
  reviewTitle: "Review your order",
  addMoreDetails: "Add more details",
  hideOptionalFields: "Hide optional fields",
  continue: "Continue",
  back: "Back",
  placeOrder: "Place order",
  placingOrder: "Placing order...",
  mobileOrderSummary: "Order summary",
  showOrderSummary: "Show order summary",
  hideOrderSummary: "Hide order summary",
  successTitle: "Order confirmed",
  successDescription: "Thank you for your purchase. Your order has been received.",
  continueShopping: "Continue shopping",
  viewOrders: "View orders",
  backToCart: "Back to cart",
  estimatedDelivery: "Estimated delivery",
  orderNumber: "Order number",
  loading: "Loading checkout",
  errorTitle: "Unable to load checkout",
  retry: "Try again",
  orderSummary: "Order summary",
  couponApplied: "Coupon applied successfully",
  couponFailed: "Unable to apply coupon",
  couponAlreadyApplied: "This coupon is already applied.",
  couponRemoved: "Coupon removed",
  couponNetworkError:
    "We couldn't reach the server to validate your coupon. Please check your connection and try again.",
  removeCoupon: "Remove coupon",
  applyingCoupon: "Applying...",
  orderPlaced: "Order placed successfully",
  orderFailed: "Unable to place order",
  paymentWarning: "Your payment details will be lost if you leave this page.",
  cardDetailsTitle: "Card details",
  cardBrandLabel: "Card brand",
  grandTotal: "Grand total",
} as const;
