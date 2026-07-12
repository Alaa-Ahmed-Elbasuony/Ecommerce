import { z } from "zod";

export const wishlistProductIdSchema = z
  .string()
  .trim()
  .min(1, "Product ID is required");

export const wishlistItemApiSchema = z.object({
  productId: wishlistProductIdSchema,
});

export const wishlistApiResponseSchema = z.object({
  items: z.array(wishlistItemApiSchema),
});

export const wishlistAddRequestSchema = z.object({
  productId: wishlistProductIdSchema,
});

export type WishlistApiResponse = z.infer<typeof wishlistApiResponseSchema>;
export type WishlistAddRequest = z.infer<typeof wishlistAddRequestSchema>;
