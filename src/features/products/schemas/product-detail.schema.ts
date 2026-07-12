import { z } from "zod";

export const productSlugSchema = z
  .string()
  .trim()
  .min(1, "Product slug is required.")
  .max(200);

export const productSpecificationSchema = z.object({
  key: z.string().min(1),
  value: z.string(),
});

export const productAttributeSchema = z.object({
  key: z.string().min(1),
  label: z.string().min(1),
  value: z.string(),
});

export const productVariantOptionSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  value: z.string().min(1),
  available: z.boolean(),
});

export const productVariantSchema = z.object({
  id: z.string().min(1),
  type: z.string().min(1),
  label: z.string().min(1),
  options: z.array(productVariantOptionSchema).min(1),
});

export const productReviewPreviewItemSchema = z.object({
  id: z.string().min(1),
  authorName: z.string().min(1),
  rating: z.number().min(0).max(5),
  title: z.string().min(1),
  excerpt: z.string(),
  createdAt: z.string().datetime(),
});

export const productApiDtoSchema = z.object({
  id: z.string().min(1),
  slug: z.string().min(1),
  title: z.string().min(1),
  description: z.string(),
  shortDescription: z.string(),
  sku: z.string().min(1),
  brand: z.string().min(1),
  category: z.string().min(1),
  images: z.array(
    z.object({
      url: z.string().min(1),
      alt: z.string(),
      width: z.number().int().positive(),
      height: z.number().int().positive(),
    }),
  ),
  thumbnail: z.string().min(1),
  currency: z.enum(["USD", "EUR", "GBP"]),
  price: z.number().nonnegative(),
  compareAtPrice: z.number().nonnegative().nullable(),
  discountPercentage: z.number().min(0).max(100).nullable(),
  stockStatus: z.enum(["in_stock", "low_stock", "out_of_stock", "preorder"]),
  stockQuantity: z.number().int().nonnegative(),
  averageRating: z.number().min(0).max(5),
  reviewCount: z.number().int().nonnegative(),
  specifications: z.array(productSpecificationSchema),
  attributes: z.array(productAttributeSchema),
  variants: z.array(productVariantSchema),
  tags: z.array(z.string()),
  createdAt: z.string().datetime(),
});

export const productReviewsPreviewApiResponseSchema = z.object({
  averageRating: z.number().min(0).max(5),
  reviewCount: z.number().int().nonnegative(),
  items: z.array(productReviewPreviewItemSchema),
});

export const productRelatedApiResponseSchema = z.object({
  items: z.array(productApiDtoSchema),
});
