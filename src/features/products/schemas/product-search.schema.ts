import { z } from "zod";

import {
  PRODUCT_DEFAULT_LIMIT,
  PRODUCT_DEFAULT_PAGE,
  PRODUCT_MAX_LIMIT,
} from "@/features/products/constants";
import {
  PRODUCT_AVAILABILITY_FILTER_VALUES,
  PRODUCT_SORT_OPTIONS,
} from "@/features/products/constants/product-search.constants";

const optionalTrimmedString = z
  .string()
  .trim()
  .transform((value) => (value.length > 0 ? value : undefined))
  .optional();

const optionalCoercedNumber = z.preprocess((value) => {
  if (value === undefined || value === null || value === "") {
    return undefined;
  }

  return value;
}, z.coerce.number().optional());

export const productSortOptionSchema = z.enum(PRODUCT_SORT_OPTIONS);

export const productAvailabilityFilterSchema = z.enum(
  PRODUCT_AVAILABILITY_FILTER_VALUES,
);

export const productFilterParamsSchema = z
  .object({
    category: optionalTrimmedString,
    brand: optionalTrimmedString,
    minPrice: optionalCoercedNumber.pipe(z.number().nonnegative().optional()),
    maxPrice: optionalCoercedNumber.pipe(z.number().nonnegative().optional()),
    rating: optionalCoercedNumber.pipe(
      z.number().int().min(1).max(5).optional(),
    ),
    availability: productAvailabilityFilterSchema.optional(),
    sort: productSortOptionSchema.optional(),
  })
  .superRefine((value, context) => {
    if (
      value.minPrice !== undefined &&
      value.maxPrice !== undefined &&
      value.minPrice > value.maxPrice
    ) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        message: "minPrice cannot be greater than maxPrice",
        path: ["minPrice"],
      });
    }
  });

export const productSearchParamsSchema = productFilterParamsSchema
  .extend({
    q: optionalTrimmedString,
    page: z.coerce.number().int().min(1).default(PRODUCT_DEFAULT_PAGE),
    limit: z.coerce
      .number()
      .int()
      .min(1)
      .max(PRODUCT_MAX_LIMIT)
      .default(PRODUCT_DEFAULT_LIMIT),
  })
  .transform((value) => ({
    ...value,
    q: value.q,
    page: value.page,
    limit: value.limit,
  }));

export type ProductSearchParamsInput = z.input<typeof productSearchParamsSchema>;
export type ProductSearchParamsOutput = z.output<
  typeof productSearchParamsSchema
>;

export const availableProductFiltersSchema = z.object({
  categories: z.array(
    z.object({
      value: z.string(),
      label: z.string(),
      count: z.number().int().nonnegative(),
    }),
  ),
  brands: z.array(
    z.object({
      value: z.string(),
      label: z.string(),
      count: z.number().int().nonnegative(),
    }),
  ),
  priceRange: z.object({
    min: z.number().nonnegative(),
    max: z.number().nonnegative(),
  }),
  ratings: z.array(
    z.object({
      value: z.string(),
      label: z.string(),
      count: z.number().int().nonnegative(),
    }),
  ),
  availabilities: z.array(
    z.object({
      value: z.string(),
      label: z.string(),
      count: z.number().int().nonnegative(),
    }),
  ),
});
