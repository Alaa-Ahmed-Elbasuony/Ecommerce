import { z } from "zod";

import { emailSchema, passwordSchema } from "@/features/auth/schemas/password.schema";

export const profileGenderSchema = z.enum([
  "male",
  "female",
  "other",
  "prefer_not_to_say",
]);

export const profileNameSchema = z
  .string()
  .trim()
  .min(2, "First name must be at least 2 characters.")
  .max(50, "First name must be at most 50 characters.");

export const profileLastNameSchema = z
  .string()
  .trim()
  .min(2, "Last name must be at least 2 characters.")
  .max(50, "Last name must be at most 50 characters.");

export const profilePhoneSchema = z
  .string()
  .trim()
  .min(7, "Enter a valid phone number.")
  .max(20, "Phone number is too long.");

export const profileDateOfBirthSchema = z
  .string()
  .trim()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Enter a valid date (YYYY-MM-DD).")
  .refine((value) => {
    const date = new Date(value);
    return !Number.isNaN(date.getTime());
  }, "Enter a valid date of birth.")
  .refine((value) => {
    const date = new Date(value);
    const today = new Date();
    return date <= today;
  }, "Date of birth cannot be in the future.");

export const profileFormSchema = z.object({
  firstName: profileNameSchema,
  lastName: profileLastNameSchema,
  email: emailSchema,
  phone: profilePhoneSchema,
  dateOfBirth: profileDateOfBirthSchema,
  gender: profileGenderSchema,
});

export const updateProfileRequestSchema = profileFormSchema;

export const changePasswordFormSchema = z
  .object({
    currentPassword: z
      .string()
      .min(1, "Current password is required."),
    newPassword: passwordSchema,
    confirmPassword: z
      .string()
      .min(1, "Please confirm your new password."),
  })
  .superRefine((values, context) => {
    if (values.newPassword !== values.confirmPassword) {
      context.addIssue({
        code: "custom",
        message: "Passwords do not match.",
        path: ["confirmPassword"],
      });
    }

    if (
      values.currentPassword.length > 0 &&
      values.newPassword.length > 0 &&
      values.currentPassword === values.newPassword
    ) {
      context.addIssue({
        code: "custom",
        message: "New password must be different from your current password.",
        path: ["newPassword"],
      });
    }
  });

export const changePasswordRequestSchema = changePasswordFormSchema;

export const profileApiResponseSchema = z.object({
  id: z.string().min(1),
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  email: emailSchema,
  phone: z.string().min(1),
  avatar: z
    .union([z.string().url(), z.literal(""), z.null()])
    .transform((value) => value || null),
  dateOfBirth: z
    .string()
    .nullable()
    .or(z.literal(""))
    .transform((value) => value || null),
  gender: profileGenderSchema.nullable(),
  createdAt: z.string().min(1),
  updatedAt: z.string().min(1),
});

export const updateProfileApiRequestSchema = z.object({
  firstName: profileNameSchema,
  lastName: profileLastNameSchema,
  email: emailSchema,
  phone: profilePhoneSchema,
  dateOfBirth: z.string().nullable(),
  gender: profileGenderSchema.nullable(),
});

export const changePasswordApiRequestSchema = z.object({
  currentPassword: z.string().min(1),
  newPassword: passwordSchema,
});

export const avatarUploadApiResponseSchema = z.object({
  avatar: z.string().url(),
});

export type ProfileFormValues = z.infer<typeof profileFormSchema>;
export type ChangePasswordFormValues = z.infer<typeof changePasswordFormSchema>;
export type ProfileApiResponse = z.infer<typeof profileApiResponseSchema>;
export type UpdateProfileApiRequest = z.infer<typeof updateProfileApiRequestSchema>;
export type ChangePasswordApiRequest = z.infer<typeof changePasswordApiRequestSchema>;
export type AvatarUploadApiResponse = z.infer<typeof avatarUploadApiResponseSchema>;
