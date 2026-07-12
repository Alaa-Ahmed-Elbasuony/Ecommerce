import { z } from "zod";

import { emailSchema } from "@/features/auth/schemas/password.schema";

export const checkoutNameSchema = z
  .string()
  .trim()
  .min(2, "Must be at least 2 characters")
  .max(80, "Must be at most 80 characters");

export const checkoutPhoneSchema = z
  .string()
  .trim()
  .min(7, "Enter a valid phone number")
  .max(20, "Phone number is too long");

export const checkoutAddressLineSchema = z
  .string()
  .trim()
  .min(3, "Address is required")
  .max(120, "Address is too long");

export const checkoutOptionalAddressLineSchema = z
  .string()
  .trim()
  .max(120, "Address line is too long")
  .optional()
  .or(z.literal(""));

export const checkoutCitySchema = z
  .string()
  .trim()
  .min(2, "City is required")
  .max(80, "City is too long");

export const checkoutStateSchema = z
  .string()
  .trim()
  .min(2, "State or region is required")
  .max(80, "State or region is too long");

export const checkoutPostalCodeSchema = z
  .string()
  .trim()
  .min(3, "Postal code is required")
  .max(20, "Postal code is too long");

export const checkoutCountrySchema = z
  .string()
  .trim()
  .min(2, "Country is required")
  .max(80, "Country is too long");

export const shippingAddressSchema = z.object({
  firstName: checkoutNameSchema,
  lastName: checkoutNameSchema,
  email: emailSchema,
  phone: checkoutPhoneSchema,
  addressLine1: checkoutAddressLineSchema,
  addressLine2: checkoutOptionalAddressLineSchema,
  city: checkoutCitySchema,
  state: checkoutStateSchema,
  postalCode: checkoutPostalCodeSchema,
  country: checkoutCountrySchema,
});

export const billingAddressSchema = shippingAddressSchema;

export const deliveryMethodIdSchema = z
  .string()
  .trim()
  .min(1, "Select a delivery method");

export const paymentMethodIdSchema = z
  .string()
  .trim()
  .min(1, "Select a payment method");

export const checkoutFormSchema = z
  .object({
    shippingAddress: shippingAddressSchema,
    billingAddress: billingAddressSchema,
    sameAsShipping: z.boolean(),
    deliveryMethodId: deliveryMethodIdSchema,
    paymentMethodId: paymentMethodIdSchema,
  })
  .superRefine((values, context) => {
    if (values.sameAsShipping) {
      return;
    }

    const billingResult = billingAddressSchema.safeParse(values.billingAddress);

    if (!billingResult.success) {
      for (const issue of billingResult.error.issues) {
        context.addIssue({
          ...issue,
          path: ["billingAddress", ...issue.path],
        });
      }
    }
  });

export const checkoutSummaryRequestSchema = checkoutFormSchema;

export const placeOrderRequestSchema = checkoutFormSchema;

export const checkoutSummaryItemApiSchema = z.object({
  id: z.string().min(1),
  productId: z.string().min(1),
  title: z.string().min(1),
  thumbnail: z.string().min(1),
  quantity: z.number().int().positive(),
  unitPrice: z.number().nonnegative(),
  totalPrice: z.number().nonnegative(),
});

export const checkoutSummaryApiResponseSchema = z.object({
  items: z.array(checkoutSummaryItemApiSchema),
  subtotal: z.number().nonnegative(),
  discount: z.number().nonnegative(),
  shipping: z.number().nonnegative(),
  tax: z.number().nonnegative(),
  total: z.number().nonnegative(),
  currency: z.enum(["USD", "EUR", "GBP"]),
  deliveryMethodId: z.string().min(1),
  paymentMethodId: z.string().min(1),
});

export const placeOrderApiResponseSchema = z.object({
  orderId: z.string().min(1),
  status: z.literal("placed"),
  placedAt: z.string().min(1),
  message: z.string().min(1),
});

export type ShippingAddressFormValues = z.infer<typeof shippingAddressSchema>;
export type BillingAddressFormValues = z.infer<typeof billingAddressSchema>;
export type CheckoutFormValues = z.infer<typeof checkoutFormSchema>;
export type CheckoutSummaryApiResponse = z.infer<
  typeof checkoutSummaryApiResponseSchema
>;
export type PlaceOrderApiResponse = z.infer<typeof placeOrderApiResponseSchema>;
