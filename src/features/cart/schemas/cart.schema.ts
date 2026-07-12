import { z } from "zod";

import type { CurrencyCode } from "@/features/products/types";

const stockStatusSchema = z.enum([
  "in_stock",
  "low_stock",
  "out_of_stock",
  "preorder",
]);

const currencyCodeSchema = z.enum(["USD", "EUR", "GBP"]);

export const cartProductIdSchema = z
  .string()
  .trim()
  .min(1, "Product ID is required");

export const cartItemIdSchema = z
  .string()
  .trim()
  .min(1, "Cart item ID is required");

export const cartQuantitySchema = z
  .number()
  .int("Quantity must be a whole number")
  .positive("Quantity must be at least 1");

export const cartCouponCodeSchema = z
  .string()
  .trim()
  .min(3, "Coupon code must be at least 3 characters")
  .max(32, "Coupon code must be at most 32 characters")
  .transform((value) => value.toUpperCase());

export const cartItemApiSchema = z.object({
  id: cartItemIdSchema,
  productId: cartProductIdSchema,
  productSlug: z.string().min(1),
  sku: z.string().min(1),
  title: z.string().min(1),
  thumbnail: z.string().min(1),
  quantity: cartQuantitySchema,
  unitPrice: z.number().nonnegative(),
  totalPrice: z.number().nonnegative(),
  stockStatus: stockStatusSchema,
});

export const cartCouponApiSchema = z
  .object({
    code: z.string().min(1),
    discountAmount: z.number().nonnegative(),
    discountType: z.enum(["fixed", "percentage"]),
  })
  .nullable();

export const cartApiResponseSchema = z.object({
  id: z.string().min(1),
  items: z.array(cartItemApiSchema),
  subtotal: z.number().nonnegative(),
  discount: z.number().nonnegative(),
  shipping: z.number().nonnegative(),
  tax: z.number().nonnegative(),
  total: z.number().nonnegative(),
  currency: currencyCodeSchema,
  coupon: cartCouponApiSchema,
  createdAt: z.string().min(1),
  updatedAt: z.string().min(1),
});

export const cartAddItemRequestSchema = z.object({
  productId: cartProductIdSchema,
  quantity: cartQuantitySchema.optional().default(1),
});

export const cartUpdateItemRequestSchema = z.object({
  quantity: cartQuantitySchema,
});

export const cartApplyCouponRequestSchema = z.object({
  code: cartCouponCodeSchema,
});

export type CartApiResponse = z.infer<typeof cartApiResponseSchema>;
export type CartAddItemRequest = z.infer<typeof cartAddItemRequestSchema>;
export type CartUpdateItemRequest = z.infer<typeof cartUpdateItemRequestSchema>;
export type CartApplyCouponRequest = z.infer<typeof cartApplyCouponRequestSchema>;

export function parseCurrencyCode(value: string): CurrencyCode {
  return currencyCodeSchema.parse(value);
}
