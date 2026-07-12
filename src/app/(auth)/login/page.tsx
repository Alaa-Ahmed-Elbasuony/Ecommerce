import type { Metadata } from "next";

import { AuthPageShell } from "@/features/auth/components/auth-page-shell";
import { LoginForm } from "@/features/auth/login/login-form";
import { sanitizeRedirectPath } from "@/features/auth/utils/redirect";
import { APP_ROUTES } from "@/shared/constants/app";

import { createLoginMetadata } from "@/shared/seo/metadata";

export const metadata: Metadata = createLoginMetadata();

type LoginPageProps = {
  searchParams: Promise<{
    redirectTo?: string;
  }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams;
  const redirectTo = sanitizeRedirectPath(params.redirectTo, APP_ROUTES.home);

  return (
    <AuthPageShell
      title="Sign in"
      description="Access your account to continue shopping."
    >
      <LoginForm redirectTo={redirectTo} />
    </AuthPageShell>
  );
}
