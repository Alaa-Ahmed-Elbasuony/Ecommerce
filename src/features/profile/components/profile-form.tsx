"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";

import { Label } from "@/components/ui/label";
import { AuthFormMessage } from "@/features/auth/components/auth-form-message";
import {
  applyServerFieldErrors,
  getFormErrorMessage,
} from "@/features/auth/utils/map-server-errors";
import { ProfileFormField } from "@/features/profile/components/profile-form-field";
import { SaveChangesButton } from "@/features/profile/components/save-changes-button";
import {
  PROFILE_GENDER_OPTIONS,
  PROFILE_LABELS,
} from "@/features/profile/constants";
import { useUpdateProfile } from "@/features/profile/hooks";
import {
  profileFormSchema,
  type ProfileFormValues,
} from "@/features/profile/schemas";
import type { Profile } from "@/features/profile/types";
import { cn } from "@/lib/utils";

type ProfileFormProps = {
  profile: Profile;
  onSuccess?: () => void;
  className?: string;
};

function ProfileForm({ profile, onSuccess, className }: ProfileFormProps) {
  const updateProfileMutation = useUpdateProfile();
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileFormSchema),
    defaultValues: {
      firstName: profile.firstName,
      lastName: profile.lastName,
      email: profile.email,
      phone: profile.phone,
      dateOfBirth: profile.dateOfBirth ?? "",
      gender: profile.gender ?? "prefer_not_to_say",
    },
  });

  useEffect(() => {
    reset({
      firstName: profile.firstName,
      lastName: profile.lastName,
      email: profile.email,
      phone: profile.phone,
      dateOfBirth: profile.dateOfBirth ?? "",
      gender: profile.gender ?? "prefer_not_to_say",
    });
  }, [profile, reset]);

  const onSubmit = handleSubmit(async (values) => {
    try {
      await updateProfileMutation.mutateAsync({
        firstName: values.firstName,
        lastName: values.lastName,
        email: values.email,
        phone: values.phone,
        dateOfBirth: values.dateOfBirth,
        gender: values.gender,
      });
      onSuccess?.();
    } catch (error) {
      applyServerFieldErrors(error, setError);
    }
  });

  const isLoading = isSubmitting || updateProfileMutation.isPending;
  const formError = updateProfileMutation.isError
    ? getFormErrorMessage(
        updateProfileMutation.error,
        "Unable to update your profile. Please try again.",
      )
    : undefined;
  const successMessage = updateProfileMutation.isSuccess
    ? PROFILE_LABELS.profileUpdated
    : undefined;

  return (
    <form onSubmit={onSubmit} noValidate className={cn("space-y-6", className)}>
      <div className="grid gap-4 sm:grid-cols-2">
        <ProfileFormField
          label={PROFILE_LABELS.firstName}
          autoComplete="given-name"
          disabled={isLoading}
          error={errors.firstName?.message}
          {...register("firstName")}
        />

        <ProfileFormField
          label={PROFILE_LABELS.lastName}
          autoComplete="family-name"
          disabled={isLoading}
          error={errors.lastName?.message}
          {...register("lastName")}
        />

        <ProfileFormField
          label={PROFILE_LABELS.email}
          type="email"
          autoComplete="email"
          disabled={isLoading}
          error={errors.email?.message}
          containerClassName="sm:col-span-2"
          {...register("email")}
        />

        <ProfileFormField
          label={PROFILE_LABELS.phone}
          type="tel"
          autoComplete="tel"
          disabled={isLoading}
          error={errors.phone?.message}
          {...register("phone")}
        />

        <ProfileFormField
          label={PROFILE_LABELS.dateOfBirth}
          type="date"
          autoComplete="bday"
          disabled={isLoading}
          error={errors.dateOfBirth?.message}
          {...register("dateOfBirth")}
        />

        <div className="space-y-2">
          <Label htmlFor="profile-gender">{PROFILE_LABELS.gender}</Label>
          <select
            id="profile-gender"
            disabled={isLoading}
            aria-invalid={Boolean(errors.gender)}
            aria-describedby={errors.gender ? "profile-gender-error" : undefined}
            className="border-input bg-background focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 flex h-9 w-full rounded-lg border px-3 py-2 text-sm shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-3 disabled:cursor-not-allowed disabled:opacity-50"
            {...register("gender")}
          >
            {PROFILE_GENDER_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {errors.gender?.message ? (
            <p
              id="profile-gender-error"
              className="text-destructive text-sm"
              role="alert"
            >
              {errors.gender.message}
            </p>
          ) : null}
        </div>
      </div>

      <AuthFormMessage id="profile-form-error" message={formError} />
      <AuthFormMessage
        id="profile-form-success"
        message={successMessage}
        variant="success"
      />

      <SaveChangesButton
        isLoading={isLoading}
        loadingText={PROFILE_LABELS.savingChanges}
        disabled={!isDirty && !updateProfileMutation.isPending}
      >
        {PROFILE_LABELS.saveChanges}
      </SaveChangesButton>
    </form>
  );
}

export { ProfileForm };
