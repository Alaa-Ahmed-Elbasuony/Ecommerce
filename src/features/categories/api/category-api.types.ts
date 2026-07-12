import type { z } from "zod";

import type {
  categoryApiDtoSchema,
  categoryListApiResponseSchema,
} from "@/features/categories/schemas";

export type CategoryApiDto = z.infer<typeof categoryApiDtoSchema>;

export type CategoryListApiResponse = z.infer<
  typeof categoryListApiResponseSchema
>;
