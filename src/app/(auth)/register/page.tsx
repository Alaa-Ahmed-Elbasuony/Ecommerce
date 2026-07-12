import type { Metadata } from "next";

import { AuthPageShell } from "@/features/auth/components/auth-page-shell";
import { RegisterForm } from "@/features/auth/register/register-form";
import { sanitizeRedirectPath } from "@/features/auth/utils/redirect";
import { APP_ROUTES } from "@/shared/constants/app";

import { createRegisterMetadata } from "@/shared/seo/metadata";

export const metadata: Metadata = createRegisterMetadata();

type RegisterPageProps = {
  searchParams: Promise<{
    redirectTo?: string;
  }>;
};

export default async function RegisterPage({ searchParams }: RegisterPageProps) {
  const params = await searchParams;
  const redirectTo = sanitizeRedirectPath(params.redirectTo, APP_ROUTES.home);

  return (
    <AuthPageShell
      title="Create account"
      description="Join the store to save your preferences and checkout faster."
    >
      <RegisterForm redirectTo={redirectTo} />
    </AuthPageShell>
  );
}
