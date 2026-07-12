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
import { useLogin } from "@/features/auth/hooks";
import { loginSchema, type LoginFormValues } from "@/features/auth/schemas";
import {
  applyServerFieldErrors,
  getFormErrorMessage,
} from "@/features/auth/utils/map-server-errors";

type LoginFormProps = {
  redirectTo?: string | null;
};

function LoginForm({ redirectTo }: LoginFormProps) {
  const loginMutation = useLogin({ redirectTo });
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    try {
      await loginMutation.mutateAsync(values);
    } catch (error) {
      applyServerFieldErrors(error, setError);
    }
  });

  const formError = loginMutation.isError
    ? getFormErrorMessage(loginMutation.error, "Unable to sign in. Please try again.")
    : undefined;

  const isLoading = isSubmitting || loginMutation.isPending;

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <AuthFormField
        label="Email"
        type="email"
        autoComplete="email"
        disabled={isLoading}
        error={errors.email?.message}
        {...register("email")}
      />

      <AuthFormField
        label="Password"
        type="password"
        autoComplete="current-password"
        disabled={isLoading}
        error={errors.password?.message}
        {...register("password")}
      />

      <AuthFormMessage id="login-form-error" message={formError} />

      <AuthFormFooter>
        <AuthLoadingButton isLoading={isLoading} loadingText="Signing in">
          Sign in
        </AuthLoadingButton>

        <div className="flex flex-col gap-2 text-sm">
          <Link
            href={AUTH_ROUTES.forgotPassword}
            className="text-primary font-medium underline-offset-4 hover:underline"
          >
            Forgot your password?
          </Link>
          <p>
            Don&apos;t have an account?{" "}
            <Link
              href={AUTH_ROUTES.register}
              className="text-primary font-medium underline-offset-4 hover:underline"
            >
              Create one
            </Link>
          </p>
        </div>
      </AuthFormFooter>
    </form>
  );
}

export { LoginForm };
