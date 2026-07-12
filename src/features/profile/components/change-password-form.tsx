"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { AuthFormMessage } from "@/features/auth/components/auth-form-message";
import {
  applyServerFieldErrors,
  getFormErrorMessage,
} from "@/features/auth/utils/map-server-errors";
import { ProfileFormField } from "@/features/profile/components/profile-form-field";
import { SaveChangesButton } from "@/features/profile/components/save-changes-button";
import { PROFILE_LABELS } from "@/features/profile/constants";
import { useChangePassword } from "@/features/profile/hooks";
import {
  changePasswordFormSchema,
  type ChangePasswordFormValues,
} from "@/features/profile/schemas";
import { cn } from "@/lib/utils";

type ChangePasswordFormProps = {
  className?: string;
};

function ChangePasswordForm({ className }: ChangePasswordFormProps) {
  const changePasswordMutation = useChangePassword();
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ChangePasswordFormValues>({
    resolver: zodResolver(changePasswordFormSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    try {
      await changePasswordMutation.mutateAsync({
        currentPassword: values.currentPassword,
        newPassword: values.newPassword,
        confirmPassword: values.confirmPassword,
      });
      reset();
    } catch (error) {
      applyServerFieldErrors(error, setError);
    }
  });

  const isLoading = isSubmitting || changePasswordMutation.isPending;
  const formError = changePasswordMutation.isError
    ? getFormErrorMessage(
        changePasswordMutation.error,
        "Unable to change your password. Please try again.",
      )
    : undefined;
  const successMessage = changePasswordMutation.isSuccess
    ? PROFILE_LABELS.passwordUpdated
    : undefined;

  return (
    <form onSubmit={onSubmit} noValidate className={cn("space-y-6", className)}>
      <div className="space-y-4">
        <ProfileFormField
          label={PROFILE_LABELS.currentPassword}
          type="password"
          autoComplete="current-password"
          disabled={isLoading}
          error={errors.currentPassword?.message}
          {...register("currentPassword")}
        />

        <ProfileFormField
          label={PROFILE_LABELS.newPassword}
          type="password"
          autoComplete="new-password"
          disabled={isLoading}
          error={errors.newPassword?.message}
          {...register("newPassword")}
        />

        <ProfileFormField
          label={PROFILE_LABELS.confirmPassword}
          type="password"
          autoComplete="new-password"
          disabled={isLoading}
          error={errors.confirmPassword?.message}
          {...register("confirmPassword")}
        />
      </div>

      <AuthFormMessage id="change-password-form-error" message={formError} />
      <AuthFormMessage
        id="change-password-form-success"
        message={successMessage}
        variant="success"
      />

      <SaveChangesButton
        isLoading={isLoading}
        loadingText={PROFILE_LABELS.updatingPassword}
      >
        {PROFILE_LABELS.updatePassword}
      </SaveChangesButton>
    </form>
  );
}

export { ChangePasswordForm };
