import { z } from "zod";

const currencyCodeSchema = z.enum(["USD", "EUR", "GBP"]);

export const recentlyViewedProductIdSchema = z
  .string()
  .trim()
  .min(1, "Product ID is required");

export const recentlyViewedItemSchema = z.object({
  productId: recentlyViewedProductIdSchema,
  slug: z.string().trim().min(1),
  title: z.string().trim().min(1),
  thumbnail: z.string().trim().min(1),
  price: z.number().nonnegative(),
  currency: currencyCodeSchema,
  viewedAt: z.string().datetime(),
});

export const recentlyViewedCollectionSchema = z.object({
  items: z.array(recentlyViewedItemSchema),
  total: z.number().int().nonnegative(),
});

export const recentlyViewedTrackInputSchema = z.object({
  productId: recentlyViewedProductIdSchema,
  slug: z.string().trim().min(1),
  title: z.string().trim().min(1),
  thumbnail: z.string().trim().min(1),
  price: z.number().nonnegative(),
  currency: currencyCodeSchema,
});

export const recentlyViewedApiResponseSchema = recentlyViewedCollectionSchema;

export const recentlyViewedTrackRequestSchema = recentlyViewedTrackInputSchema;

export type RecentlyViewedApiResponse = z.infer<
  typeof recentlyViewedApiResponseSchema
>;
export type RecentlyViewedTrackRequest = z.infer<
  typeof recentlyViewedTrackRequestSchema
>;
