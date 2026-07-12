import type { Metadata } from "next";

import { AuthPageShell } from "@/features/auth/components/auth-page-shell";
import { ResetPasswordForm } from "@/features/auth/reset-password/reset-password-form";

import { createResetPasswordMetadata } from "@/shared/seo/metadata";

export const metadata: Metadata = createResetPasswordMetadata();

type ResetPasswordPageProps = {
  searchParams: Promise<{
    token?: string;
  }>;
};

export default async function ResetPasswordPage({
  searchParams,
}: ResetPasswordPageProps) {
  const params = await searchParams;

  return (
    <AuthPageShell
      title="Reset password"
      description="Enter a new password to secure your account."
    >
      <ResetPasswordForm token={params.token} />
    </AuthPageShell>
  );
}
