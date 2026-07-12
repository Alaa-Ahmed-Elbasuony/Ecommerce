import { z } from "zod";

import { productApiDtoSchema } from "@/features/products/schemas/product-detail.schema";

export const productListParamsSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
});

export type ProductListParamsInput = z.input<typeof productListParamsSchema>;
export type ProductListParamsOutput = z.output<typeof productListParamsSchema>;

export { productApiDtoSchema };

export const productListApiResponseSchema = z.object({
  items: z.array(productApiDtoSchema),
  page: z.number().int().min(1),
  limit: z.number().int().min(1),
  totalItems: z.number().int().nonnegative(),
  totalPages: z.number().int().nonnegative(),
});
