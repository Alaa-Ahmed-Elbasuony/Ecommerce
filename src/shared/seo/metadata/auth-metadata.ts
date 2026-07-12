import type { Metadata } from "next";

import { AUTH_ROUTES } from "@/features/auth/constants";
import { createPageMetadata } from "@/shared/seo/metadata/create-page-metadata";

export function createLoginMetadata(): Metadata {
  return createPageMetadata({
    title: "Sign in",
    description: "Sign in to your account.",
    path: AUTH_ROUTES.login,
    indexing: "noindex",
  });
}

export function createRegisterMetadata(): Metadata {
  return createPageMetadata({
    title: "Create account",
    description: "Create a new account.",
    path: AUTH_ROUTES.register,
    indexing: "noindex",
  });
}

export function createForgotPasswordMetadata(): Metadata {
  return createPageMetadata({
    title: "Forgot password",
    description: "Request password reset instructions.",
    path: AUTH_ROUTES.forgotPassword,
    indexing: "noindex",
  });
}

export function createResetPasswordMetadata(): Metadata {
  return createPageMetadata({
    title: "Reset password",
    description: "Choose a new password for your account.",
    path: AUTH_ROUTES.resetPassword,
    indexing: "noindex",
  });
}
