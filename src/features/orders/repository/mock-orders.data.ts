import { PAYMENT_METHODS } from "@/features/checkout/constants";
import {
  findMockProductById,
  MOCK_PRODUCTS,
} from "@/features/products/repository/mock-products.data";
import type { Order, OrderItem, OrderStatus } from "@/features/orders/types";
import { buildOrderTimeline } from "@/features/orders/utils/order-display";

const SAMPLE_ADDRESS = {
  firstName: "Alex",
  lastName: "Morgan",
  email: "alex.morgan@example.com",
  phone: "+1 555 010 2000",
  addressLine1: "742 Evergreen Terrace",
  city: "Springfield",
  state: "IL",
  postalCode: "62704",
  country: "United States",
} as const;

const ORDER_STATUSES: OrderStatus[] = [
  "pending",
  "confirmed",
  "processing",
  "shipped",
  "delivered",
  "cancelled",
  "returned",
];

function createOrderItem(productIndex: number, quantity: number): OrderItem {
  const product = MOCK_PRODUCTS[productIndex % MOCK_PRODUCTS.length];

  if (!product) {
    throw new Error("Mock product seed is unavailable.");
  }

  const unitPrice = product.price;
  const totalPrice = Math.round(unitPrice * quantity * 100) / 100;

  return {
    productId: product.id,
    productSlug: product.slug,
    productName: product.title,
    thumbnail: product.thumbnail,
    sku: product.sku,
    quantity,
    unitPrice,
    totalPrice,
  };
}

function resolvePaymentMethod(index: number) {
  const method = PAYMENT_METHODS[index % PAYMENT_METHODS.length] ?? PAYMENT_METHODS[0];

  return {
    methodId: method.id,
    methodLabel: method.label,
    last4: method.id === "card" ? String(1000 + index).slice(-4) : undefined,
    brand: method.id === "card" ? "Visa" : undefined,
    displayStatus:
      method.id === "cod" ? "Pay on delivery" : "Payment authorized (display only)",
  };
}

function createMockOrder(index: number): Order {
  const orderNumber = `ORD-${String(100250 + index)}`;
  const id = orderNumber;
  const status = ORDER_STATUSES[index % ORDER_STATUSES.length] ?? "processing";
  const createdAt = new Date(
    Date.UTC(2025, index % 12, (index % 25) + 1, 10 + (index % 8)),
  ).toISOString();
  const updatedAt = new Date(
    new Date(createdAt).getTime() + (index + 1) * 86_400_000,
  ).toISOString();

  const items = [
    createOrderItem(index, 1 + (index % 3)),
    ...(index % 2 === 0 ? [createOrderItem(index + 3, 1)] : []),
  ];

  const subtotal = items.reduce((sum, item) => sum + item.totalPrice, 0);
  const discount = index % 4 === 0 ? 10 : 0;
  const shipping = index % 3 === 0 ? 0 : 9.99;
  const tax = Math.round((subtotal - discount) * 0.08 * 100) / 100;
  const total = Math.round((subtotal - discount + shipping + tax) * 100) / 100;
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return {
    id,
    orderNumber,
    status,
    createdAt,
    updatedAt,
    currency: "USD",
    subtotal,
    shipping,
    tax,
    discount,
    total,
    items,
    shippingAddress: { ...SAMPLE_ADDRESS },
    billingAddress: { ...SAMPLE_ADDRESS },
    payment: resolvePaymentMethod(index),
    summary: {
      subtotal,
      shipping,
      tax,
      discount,
      total,
      currency: "USD",
      itemCount,
    },
    timeline: buildOrderTimeline(status, createdAt, updatedAt),
  };
}

export const MOCK_ORDERS: Order[] = Array.from({ length: 18 }, (_, index) =>
  createMockOrder(index),
);

export function findMockOrderById(id: string): Order | undefined {
  return MOCK_ORDERS.find((order) => order.id === id || order.orderNumber === id);
}

export function createOrderFromProductIds(
  orderId: string,
  productIds: Array<{ productId: string; quantity: number }>,
  totals: {
    subtotal: number;
    discount: number;
    shipping: number;
    tax: number;
    total: number;
    currency: Order["currency"];
  },
): Order {
  const items = productIds.map(({ productId, quantity }) => {
    const product = findMockProductById(productId);

    if (!product) {
      throw new Error(`Product ${productId} is not available for order creation.`);
    }

    const unitPrice = product.price;
    const totalPrice = Math.round(unitPrice * quantity * 100) / 100;

    return {
      productId: product.id,
      productSlug: product.slug,
      productName: product.title,
      thumbnail: product.thumbnail,
      sku: product.sku,
      quantity,
      unitPrice,
      totalPrice,
    };
  });

  const createdAt = new Date().toISOString();
  const updatedAt = createdAt;
  const status: OrderStatus = "confirmed";
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return {
    id: orderId,
    orderNumber: orderId,
    status,
    createdAt,
    updatedAt,
    currency: totals.currency,
    subtotal: totals.subtotal,
    shipping: totals.shipping,
    tax: totals.tax,
    discount: totals.discount,
    total: totals.total,
    items,
    shippingAddress: { ...SAMPLE_ADDRESS },
    billingAddress: { ...SAMPLE_ADDRESS },
    payment: resolvePaymentMethod(0),
    summary: {
      subtotal: totals.subtotal,
      shipping: totals.shipping,
      tax: totals.tax,
      discount: totals.discount,
      total: totals.total,
      currency: totals.currency,
      itemCount,
    },
    timeline: buildOrderTimeline(status, createdAt, updatedAt),
  };
}
