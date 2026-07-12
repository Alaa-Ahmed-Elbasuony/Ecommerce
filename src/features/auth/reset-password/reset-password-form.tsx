"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useEffect } from "react";
import { useForm } from "react-hook-form";

import { AuthFormField } from "@/features/auth/components/auth-form-field";
import {
  AuthFormFooter,
  AuthFormMessage,
} from "@/features/auth/components/auth-form-message";
import { AuthLoadingButton } from "@/features/auth/components/auth-loading-button";
import { AUTH_ROUTES } from "@/features/auth/constants";
import { useResetPassword } from "@/features/auth/hooks";
import {
  resetPasswordSchema,
  type ResetPasswordFormValues,
} from "@/features/auth/schemas";
import {
  applyServerFieldErrors,
  getFormErrorMessage,
} from "@/features/auth/utils/map-server-errors";

type ResetPasswordFormProps = {
  token?: string | null;
};

function ResetPasswordForm({ token }: ResetPasswordFormProps) {
  const resetPasswordMutation = useResetPassword();
  const {
    register,
    handleSubmit,
    setError,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      token: token ?? "",
      password: "",
      confirmPassword: "",
    },
  });

  useEffect(() => {
    if (token) {
      setValue("token", token, { shouldValidate: true });
    }
  }, [setValue, token]);

  const onSubmit = handleSubmit(async (values) => {
    try {
      await resetPasswordMutation.mutateAsync(values);
    } catch (error) {
      applyServerFieldErrors(error, setError);
    }
  });

  const formError = resetPasswordMutation.isError
    ? getFormErrorMessage(
        resetPasswordMutation.error,
        "Unable to reset your password. Please try again.",
      )
    : undefined;

  const successMessage = resetPasswordMutation.isSuccess
    ? resetPasswordMutation.data.message
    : undefined;

  const isLoading = isSubmitting || resetPasswordMutation.isPending;
  const missingToken = !token;

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <input type="hidden" {...register("token")} />

      {missingToken ? (
        <AuthFormMessage
          id="reset-password-missing-token"
          message="This reset link is invalid or has expired. Request a new one."
        />
      ) : null}

      <AuthFormField
        label="New password"
        type="password"
        autoComplete="new-password"
        disabled={isLoading || missingToken}
        error={errors.password?.message}
        {...register("password")}
      />

      <AuthFormField
        label="Confirm new password"
        type="password"
        autoComplete="new-password"
        disabled={isLoading || missingToken}
        error={errors.confirmPassword?.message}
        {...register("confirmPassword")}
      />

      <AuthFormMessage id="reset-password-form-error" message={formError} />
      <AuthFormMessage
        id="reset-password-form-success"
        message={successMessage}
        variant="success"
      />

      <AuthFormFooter>
        <AuthLoadingButton
          isLoading={isLoading}
          loadingText="Resetting password"
          disabled={missingToken}
        >
          Reset password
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

export { ResetPasswordForm };
