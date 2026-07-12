import { z } from "zod";

import { emailSchema } from "@/features/auth/schemas/password.schema";
import {
  detectCardBrand,
  isValidCardNumber,
  isValidCvv,
  isValidExpiry,
} from "@/features/checkout/utils/card-formatting";

export const checkoutNameSchema = z
  .string()
  .trim()
  .min(2, "Must be at least 2 characters")
  .max(80, "Must be at most 80 characters");

const PHONE_PATTERN = /^[+]?[\d\s().-]{7,20}$/;

export const checkoutPhoneSchema = z
  .string()
  .trim()
  .min(7, "Enter a valid phone number")
  .max(20, "Phone number is too long")
  .regex(PHONE_PATTERN, "Enter a valid phone number");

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

export const checkoutOptionalStateSchema = z
  .string()
  .trim()
  .max(80, "State or region is too long")
  .optional()
  .or(z.literal(""));

const POSTAL_CODE_PATTERN = /^[A-Za-z0-9][A-Za-z0-9\s-]{2,11}[A-Za-z0-9]$/;

export const checkoutPostalCodeSchema = z
  .string()
  .trim()
  .min(3, "ZIP code is required")
  .max(12, "ZIP code is too long")
  .regex(POSTAL_CODE_PATTERN, "Enter a valid ZIP code");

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
  country: checkoutCountrySchema,
  state: checkoutOptionalStateSchema,
  city: checkoutCitySchema,
  postalCode: checkoutPostalCodeSchema,
  addressLine1: checkoutAddressLineSchema,
  addressLine2: checkoutOptionalAddressLineSchema,
});

export const billingAddressSchema = shippingAddressSchema;

export const creditCardDetailsSchema = z
  .object({
    cardholderName: z
      .string()
      .trim()
      .min(2, "Cardholder name is required")
      .max(80, "Cardholder name is too long"),
    cardNumber: z
      .string()
      .trim()
      .min(1, "Card number is required")
      .refine((value) => isValidCardNumber(value), "Enter a valid card number"),
    expiry: z
      .string()
      .trim()
      .min(1, "Expiration date is required")
      .refine((value) => isValidExpiry(value), "Enter a valid MM/YY date"),
    cvv: z.string().trim().min(1, "CVV is required"),
  })
  .superRefine((values, context) => {
    const brand = detectCardBrand(values.cardNumber);

    if (!isValidCvv(values.cvv, brand)) {
      context.addIssue({
        code: "custom",
        message: "Enter a valid CVV",
        path: ["cvv"],
      });
    }
  });

export const paymentDetailsSchema = z.object({
  cardholderName: z.string(),
  cardNumber: z.string(),
  expiry: z.string(),
  cvv: z.string(),
});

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
    paymentDetails: paymentDetailsSchema,
  })
  .superRefine((values, context) => {
    if (!values.sameAsShipping) {
      const billingResult = billingAddressSchema.safeParse(values.billingAddress);

      if (!billingResult.success) {
        for (const issue of billingResult.error.issues) {
          context.addIssue({
            ...issue,
            path: ["billingAddress", ...issue.path],
          });
        }
      }
    }

    if (values.paymentMethodId === "card") {
      const cardResult = creditCardDetailsSchema.safeParse(values.paymentDetails);

      if (!cardResult.success) {
        for (const issue of cardResult.error.issues) {
          context.addIssue({
            ...issue,
            path: ["paymentDetails", ...issue.path],
          });
        }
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
  color: z.string().optional(),
  size: z.string().optional(),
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
  estimatedDelivery: z.string().optional(),
});

export type ShippingAddressFormValues = z.infer<typeof shippingAddressSchema>;
export type BillingAddressFormValues = z.infer<typeof billingAddressSchema>;
export type CreditCardDetailsFormValues = z.infer<typeof creditCardDetailsSchema>;
export type CheckoutFormValues = z.infer<typeof checkoutFormSchema>;
export type CheckoutSummaryApiResponse = z.infer<
  typeof checkoutSummaryApiResponseSchema
>;
export type PlaceOrderApiResponse = z.infer<typeof placeOrderApiResponseSchema>;
