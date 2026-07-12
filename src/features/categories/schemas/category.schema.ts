import { z } from "zod";

export const categorySlugSchema = z
  .string()
  .trim()
  .min(1, "Category slug is required.")
  .max(200);

export const categoryImageSchema = z.object({
  url: z.string().min(1),
  alt: z.string(),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
});

export const categoryApiDtoSchema: z.ZodType<CategoryApiDtoInput> = z.lazy(() =>
  z.object({
    id: z.string().min(1),
    slug: z.string().min(1),
    name: z.string().min(1),
    description: z.string(),
    image: categoryImageSchema,
    banner: categoryImageSchema.nullable(),
    icon: z.string().min(1),
    parentId: z.string().nullable(),
    children: z.array(categoryApiDtoSchema),
    productCount: z.number().int().nonnegative(),
    isFeatured: z.boolean(),
    createdAt: z.string().datetime(),
    updatedAt: z.string().datetime(),
  }),
);

export const categoryListApiResponseSchema = z.object({
  items: z.array(categoryApiDtoSchema),
  totalItems: z.number().int().nonnegative(),
});

type CategoryApiDtoInput = {
  id: string;
  slug: string;
  name: string;
  description: string;
  image: z.infer<typeof categoryImageSchema>;
  banner: z.infer<typeof categoryImageSchema> | null;
  icon: string;
  parentId: string | null;
  children: CategoryApiDtoInput[];
  productCount: number;
  isFeatured: boolean;
  createdAt: string;
  updatedAt: string;
};
