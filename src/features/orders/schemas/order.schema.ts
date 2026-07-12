import { z } from "zod";

import { shippingAddressSchema } from "@/features/checkout/schemas";

export const orderStatusSchema = z.enum([
  "pending",
  "confirmed",
  "processing",
  "shipped",
  "delivered",
  "cancelled",
  "returned",
]);

export const orderIdSchema = z.string().trim().min(1, "Order id is required");

export const orderListParamsSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
});

export const orderItemApiSchema = z.object({
  productId: z.string().min(1),
  productSlug: z.string().min(1),
  productName: z.string().min(1),
  thumbnail: z.string().min(1),
  sku: z.string().min(1),
  quantity: z.number().int().positive(),
  unitPrice: z.number().nonnegative(),
  totalPrice: z.number().nonnegative(),
});

export const orderPaymentApiSchema = z.object({
  methodId: z.string().min(1),
  methodLabel: z.string().min(1),
  last4: z.string().optional(),
  brand: z.string().optional(),
  displayStatus: z.string().min(1),
});

export const orderTotalsApiSchema = z.object({
  subtotal: z.number().nonnegative(),
  shipping: z.number().nonnegative(),
  tax: z.number().nonnegative(),
  discount: z.number().nonnegative(),
  total: z.number().nonnegative(),
  currency: z.enum(["USD", "EUR", "GBP"]),
  itemCount: z.number().int().nonnegative(),
});

export const orderTimelineEventApiSchema = z.object({
  status: orderStatusSchema,
  label: z.string().min(1),
  description: z.string().min(1),
  occurredAt: z.string().nullable(),
  isComplete: z.boolean(),
  isCurrent: z.boolean(),
});

export const orderApiSchema = z.object({
  id: z.string().min(1),
  orderNumber: z.string().min(1),
  status: orderStatusSchema,
  createdAt: z.string().min(1),
  updatedAt: z.string().min(1),
  currency: z.enum(["USD", "EUR", "GBP"]),
  subtotal: z.number().nonnegative(),
  shipping: z.number().nonnegative(),
  tax: z.number().nonnegative(),
  discount: z.number().nonnegative(),
  total: z.number().nonnegative(),
  items: z.array(orderItemApiSchema),
  shippingAddress: shippingAddressSchema,
  billingAddress: shippingAddressSchema,
  payment: orderPaymentApiSchema,
  summary: orderTotalsApiSchema,
  timeline: z.array(orderTimelineEventApiSchema),
});

export const orderListItemApiSchema = z.object({
  id: z.string().min(1),
  orderNumber: z.string().min(1),
  status: orderStatusSchema,
  createdAt: z.string().min(1),
  updatedAt: z.string().min(1),
  currency: z.enum(["USD", "EUR", "GBP"]),
  total: z.number().nonnegative(),
  itemCount: z.number().int().nonnegative(),
  previewThumbnails: z.array(z.string().min(1)),
});

export const orderListApiResponseSchema = z.object({
  items: z.array(orderListItemApiSchema),
  page: z.number().int().min(1),
  limit: z.number().int().min(1),
  totalItems: z.number().int().nonnegative(),
  totalPages: z.number().int().nonnegative(),
});

export type OrderListParamsInput = z.input<typeof orderListParamsSchema>;
export type OrderListParamsOutput = z.output<typeof orderListParamsSchema>;
export type OrderApiResponse = z.infer<typeof orderApiSchema>;
export type OrderListApiResponse = z.infer<typeof orderListApiResponseSchema>;
