import type { CurrencyCode } from "@/features/products/types";

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled"
  | "returned";

export type OrderItem = {
  productId: string;
  productSlug: string;
  productName: string;
  thumbnail: string;
  sku: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
};

export type OrderAddress = {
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

export type OrderPaymentSummary = {
  methodId: string;
  methodLabel: string;
  last4?: string;
  brand?: string;
  displayStatus: string;
};

export type OrderTotalsSummary = {
  subtotal: number;
  shipping: number;
  tax: number;
  discount: number;
  total: number;
  currency: CurrencyCode;
  itemCount: number;
};

export type OrderTimelineEvent = {
  status: OrderStatus;
  label: string;
  description: string;
  occurredAt: string | null;
  isComplete: boolean;
  isCurrent: boolean;
};

export type Order = {
  id: string;
  orderNumber: string;
  status: OrderStatus;
  createdAt: string;
  updatedAt: string;
  currency: CurrencyCode;
  subtotal: number;
  shipping: number;
  tax: number;
  discount: number;
  total: number;
  items: OrderItem[];
  shippingAddress: OrderAddress;
  billingAddress: OrderAddress;
  payment: OrderPaymentSummary;
  summary: OrderTotalsSummary;
  timeline: OrderTimelineEvent[];
};

export type OrderListItem = {
  id: string;
  orderNumber: string;
  status: OrderStatus;
  createdAt: string;
  updatedAt: string;
  currency: CurrencyCode;
  total: number;
  itemCount: number;
  previewThumbnails: string[];
};

export type OrderListParams = {
  page: number;
  limit: number;
};

export type OrderListResult = {
  items: OrderListItem[];
  page: number;
  limit: number;
  totalItems: number;
  totalPages: number;
};
