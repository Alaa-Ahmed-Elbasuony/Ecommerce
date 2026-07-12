import { z } from "zod";

import { emailSchema } from "@/features/auth/schemas/password.schema";

export const forgotPasswordSchema = z.object({
  email: emailSchema,
});

export type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>;
