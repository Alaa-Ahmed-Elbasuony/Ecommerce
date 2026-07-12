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
} as const;

export const CHECKOUT_QUERY_STALE_TIME_MS = 30_000;
export const CHECKOUT_QUERY_RETRY_COUNT = 2;
export const CHECKOUT_MOCK_NETWORK_DELAY_MS = 400;

export const CHECKOUT_STEPS = [
  "shipping",
  "billing",
  "payment",
  "review",
] as const;

export type CheckoutStepId = (typeof CHECKOUT_STEPS)[number];

export const CHECKOUT_STEP_LABELS: Record<CheckoutStepId, string> = {
  shipping: "Shipping",
  billing: "Billing",
  payment: "Payment",
  review: "Review",
};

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
  shippingTitle: "Shipping address",
  billingTitle: "Billing address",
  sameAsShipping: "Billing address is the same as shipping",
  deliveryTitle: "Delivery method",
  paymentTitle: "Payment method",
  reviewTitle: "Review your order",
  placeOrder: "Place order",
  placingOrder: "Placing order...",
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
  orderPlaced: "Order placed successfully",
  orderFailed: "Unable to place order",
  paymentWarning: "Your payment details will be lost if you leave this page.",
  cardDetailsTitle: "Card details",
  cardBrandLabel: "Card brand",
  grandTotal: "Grand total",
} as const;
