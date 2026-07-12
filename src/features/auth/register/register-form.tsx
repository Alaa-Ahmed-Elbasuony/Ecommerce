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
import { useRegister } from "@/features/auth/hooks";
import { registerSchema, type RegisterFormValues } from "@/features/auth/schemas";
import {
  applyServerFieldErrors,
  getFormErrorMessage,
} from "@/features/auth/utils/map-server-errors";

type RegisterFormProps = {
  redirectTo?: string | null;
};

function RegisterForm({ redirectTo }: RegisterFormProps) {
  const registerMutation = useRegister({ redirectTo });
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    try {
      await registerMutation.mutateAsync(values);
    } catch (error) {
      applyServerFieldErrors(error, setError);
    }
  });

  const formError = registerMutation.isError
    ? getFormErrorMessage(
        registerMutation.error,
        "Unable to create your account. Please try again.",
      )
    : undefined;

  const isLoading = isSubmitting || registerMutation.isPending;

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <AuthFormField
        label="Full name"
        autoComplete="name"
        disabled={isLoading}
        error={errors.name?.message}
        {...register("name")}
      />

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
        autoComplete="new-password"
        disabled={isLoading}
        error={errors.password?.message}
        {...register("password")}
      />

      <AuthFormField
        label="Confirm password"
        type="password"
        autoComplete="new-password"
        disabled={isLoading}
        error={errors.confirmPassword?.message}
        {...register("confirmPassword")}
      />

      <AuthFormMessage id="register-form-error" message={formError} />

      <AuthFormFooter>
        <AuthLoadingButton isLoading={isLoading} loadingText="Creating account">
          Create account
        </AuthLoadingButton>

        <p>
          Already have an account?{" "}
          <Link
            href={AUTH_ROUTES.login}
            className="text-primary font-medium underline-offset-4 hover:underline"
          >
            Sign in
          </Link>
        </p>
      </AuthFormFooter>
    </form>
  );
}

export { RegisterForm };
