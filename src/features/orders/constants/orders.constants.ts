export const ORDERS_ROUTES = {
  list: "/orders",
  detail: (id: string) => `/orders/${id}` as const,
} as const;

export const ORDERS_QUERY_KEYS = {
  all: ["orders"] as const,
  lists: () => [...ORDERS_QUERY_KEYS.all, "list"] as const,
  list: (params: Record<string, unknown>) =>
    [...ORDERS_QUERY_KEYS.lists(), params] as const,
  detail: (id: string) => [...ORDERS_QUERY_KEYS.all, "detail", id] as const,
} as const;

export const ORDERS_DEFAULT_PAGE = 1;
export const ORDERS_DEFAULT_LIMIT = 10;
export const ORDERS_MAX_LIMIT = 100;

export const ORDERS_QUERY_STALE_TIME_MS = 60_000;
export const ORDERS_QUERY_RETRY_COUNT = 2;

export const ORDERS_MOCK_STORAGE_KEY = "ecommerce:orders";
export const ORDERS_MOCK_NETWORK_DELAY_MS = 350;

export const ORDERS_URL_PARAMS = {
  page: "page",
  limit: "limit",
} as const;

export const ORDER_STATUS_LABELS = {
  pending: "Pending",
  confirmed: "Confirmed",
  processing: "Processing",
  shipped: "Shipped",
  delivered: "Delivered",
  cancelled: "Cancelled",
  returned: "Returned",
} as const;

export const ORDER_STATUS_BADGE_VARIANTS = {
  pending: "warning",
  confirmed: "secondary",
  processing: "default",
  shipped: "default",
  delivered: "success",
  cancelled: "destructive",
  returned: "outline",
} as const;

export const ORDERS_LABELS = {
  pageTitle: "Your Orders",
  pageDescription:
    "View order history, track progress, and review purchase details.",
  detailTitle: "Order Details",
  detailDescription: "Review items, shipping, billing, and payment information.",
  emptyTitle: "No orders yet",
  emptyDescription:
    "When you place an order, it will appear here with status updates and details.",
  continueShopping: "Continue shopping",
  viewOrder: "View order",
  orderNumber: "Order number",
  orderDate: "Order date",
  orderStatus: "Order status",
  orderItems: "Order items",
  shippingAddress: "Shipping address",
  billingAddress: "Billing address",
  paymentSummary: "Payment summary",
  orderTotals: "Order totals",
  orderTimeline: "Order timeline",
  loading: "Loading orders",
  loadingDetail: "Loading order details",
  errorTitle: "Unable to load orders",
  errorDetailTitle: "Unable to load order",
  notFoundTitle: "Order not found",
  notFoundDescription:
    "This order does not exist or you do not have permission to view it.",
  backToOrders: "Back to orders",
  retry: "Try again",
  subtotal: "Subtotal",
  discount: "Discount",
  shipping: "Shipping",
  tax: "Tax",
  total: "Total",
  quantity: "Qty",
  sku: "SKU",
  itemCount: "Items",
  paginationLabel: "Orders pagination",
  showingResults: "Showing orders",
} as const;
