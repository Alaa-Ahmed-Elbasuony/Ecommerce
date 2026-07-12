"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useForm } from "react-hook-form";

import { AuthFormField } from "@/features/auth/components/auth-form-field";
import {
  AuthFormFooter,
  AuthFormMessage,
} from "@/features/auth/components/auth-form-message";
import { AuthLoadingButton } from "@/features/auth/components/auth-loading-button";
import { AUTH_ROUTES } from "@/features/auth/constants";
import { useForgotPassword } from "@/features/auth/hooks";
import {
  forgotPasswordSchema,
  type ForgotPasswordFormValues,
} from "@/features/auth/schemas";
import {
  applyServerFieldErrors,
  getFormErrorMessage,
} from "@/features/auth/utils/map-server-errors";

function ForgotPasswordForm() {
  const forgotPasswordMutation = useForgotPassword();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    try {
      await forgotPasswordMutation.mutateAsync(values);
    } catch (error) {
      applyServerFieldErrors(error, setError);
    }
  });

  const formError = forgotPasswordMutation.isError
    ? getFormErrorMessage(
        forgotPasswordMutation.error,
        "Unable to send reset instructions. Please try again.",
      )
    : undefined;

  const successMessage = forgotPasswordMutation.isSuccess
    ? forgotPasswordMutation.data.message
    : undefined;

  const isLoading = isSubmitting || forgotPasswordMutation.isPending;

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <AuthFormField
        label="Email"
        type="email"
        autoComplete="email"
        disabled={isLoading}
        error={errors.email?.message}
        description="We will email reset instructions if an account exists."
        {...register("email")}
      />

      <AuthFormMessage id="forgot-password-form-error" message={formError} />
      <AuthFormMessage
        id="forgot-password-form-success"
        message={successMessage}
        variant="success"
      />

      <AuthFormFooter>
        <AuthLoadingButton isLoading={isLoading} loadingText="Sending email">
          Send reset instructions
        </AuthLoadingButton>

        <Link
          href={AUTH_ROUTES.login}
          className="text-primary font-medium underline-offset-4 hover:underline"
        >
          Back to sign in
        </Link>
      </AuthFormFooter>
    </form>
  );
}

export { ForgotPasswordForm };
