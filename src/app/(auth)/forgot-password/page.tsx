import type { Metadata } from "next";

import { AuthPageShell } from "@/features/auth/components/auth-page-shell";
import { ForgotPasswordForm } from "@/features/auth/forgot-password/forgot-password-form";

import { createForgotPasswordMetadata } from "@/shared/seo/metadata";

export const metadata: Metadata = createForgotPasswordMetadata();

export default function ForgotPasswordPage() {
  return (
    <AuthPageShell
      title="Forgot password"
      description="Enter your email and we will send reset instructions if an account exists."
    >
      <ForgotPasswordForm />
    </AuthPageShell>
  );
}
