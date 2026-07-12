export const CART_ROUTES = {
  list: "/cart",
} as const;

export const CART_QUERY_KEYS = {
  all: ["cart"] as const,
  detail: () => [...CART_QUERY_KEYS.all, "detail"] as const,
  count: () => [...CART_QUERY_KEYS.all, "count"] as const,
} as const;

export const CART_MUTATION_KEYS = {
  add: (productId: string) =>
    [...CART_QUERY_KEYS.all, "add", productId] as const,
  update: (itemId: string) =>
    [...CART_QUERY_KEYS.all, "update", itemId] as const,
  remove: (itemId: string) =>
    [...CART_QUERY_KEYS.all, "remove", itemId] as const,
  clear: () => [...CART_QUERY_KEYS.all, "clear"] as const,
  applyCoupon: () => [...CART_QUERY_KEYS.all, "apply-coupon"] as const,
  removeCoupon: () => [...CART_QUERY_KEYS.all, "remove-coupon"] as const,
} as const;

export const CART_QUERY_STALE_TIME_MS = 60_000;
export const CART_QUERY_RETRY_COUNT = 2;

export const CART_MOCK_STORAGE_KEY = "ecommerce:cart";
export const CART_MOCK_NETWORK_DELAY_MS = 300;

export const CART_QUANTITY_RULES = {
  min: 1,
  max: 99,
  step: 1,
} as const;

export const CART_MOCK_TAX_RATE = 0.08;
export const CART_MOCK_DEFAULT_SHIPPING = 9.99;
export const CART_MOCK_FREE_SHIPPING_THRESHOLD = 75;

export const CART_MOCK_COUPONS = {
  SAVE10: { discountType: "percentage" as const, discountAmount: 10 },
  FLAT5: { discountType: "fixed" as const, discountAmount: 5 },
} as const;

export const CART_LABELS = {
  pageTitle: "Shopping Cart",
  pageDescription: "Review items in your cart before checkout.",
  emptyTitle: "Your cart is empty",
  emptyDescription:
    "Looks like you have not added anything yet. Browse the catalog and find something you love.",
  continueShopping: "Continue shopping",
  proceedToCheckout: "Proceed to checkout",
  add: "Add to cart",
  added: "Added to cart",
  remove: "Remove item",
  updateQuantity: "Update quantity",
  clearCart: "Clear cart",
  loading: "Loading cart",
  errorTitle: "Unable to load cart",
  retry: "Try again",
  subtotal: "Subtotal",
  discount: "Discount",
  shipping: "Shipping",
  tax: "Tax",
  total: "Total",
  couponLabel: "Coupon code",
  couponPlaceholder: "Enter coupon code",
  applyCoupon: "Apply coupon",
  removeCoupon: "Remove coupon",
  shippingEstimate: "Shipping estimate",
  miniCartTitle: "Cart",
  viewCart: "View cart",
  checkout: "Checkout",
  quantityLabel: "Quantity",
  decreaseQuantity: "Decrease quantity",
  increaseQuantity: "Increase quantity",
  cartUpdated: "Cart updated",
  itemRemoved: "Item removed from cart",
} as const;
