"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { AuthFormMessage } from "@/features/auth/components/auth-form-message";
import {
  applyServerFieldErrors,
  getFormErrorMessage,
} from "@/features/auth/utils/map-server-errors";
import { AddressFormField } from "@/features/address-book/components/address-form-field";
import {
  ADDRESS_BOOK_LABELS,
  ADDRESS_LABEL_OPTIONS,
} from "@/features/address-book/constants";
import {
  useCreateAddress,
  useUpdateAddress,
} from "@/features/address-book/hooks";
import {
  addressFormSchema,
  type AddressFormValues,
} from "@/features/address-book/schemas";
import type { Address } from "@/features/address-book/types";
import { mapAddressToFormValues } from "@/features/address-book/utils";
import { cn } from "@/lib/utils";

const EMPTY_FORM_VALUES: AddressFormValues = {
  firstName: "",
  lastName: "",
  phone: "",
  country: "",
  state: "",
  city: "",
  street: "",
  building: "",
  apartment: "",
  postalCode: "",
  label: "home",
};

type AddressFormProps = {
  address?: Address;
  onSuccess?: () => void;
  onCancel?: () => void;
  className?: string;
  formId?: string;
  hideActions?: boolean;
};

function AddressForm({
  address,
  onSuccess,
  onCancel,
  className,
  formId = "address-form",
  hideActions = false,
}: AddressFormProps) {
  const isEditing = Boolean(address);
  const createAddressMutation = useCreateAddress();
  const updateAddressMutation = useUpdateAddress();
  const activeMutation = isEditing ? updateAddressMutation : createAddressMutation;

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<AddressFormValues>({
    resolver: zodResolver(addressFormSchema),
    defaultValues: address ? mapAddressToFormValues(address) : EMPTY_FORM_VALUES,
  });

  useEffect(() => {
    reset(address ? mapAddressToFormValues(address) : EMPTY_FORM_VALUES);
  }, [address, reset]);

  const onSubmit = handleSubmit(async (values) => {
    try {
      if (isEditing && address) {
        await updateAddressMutation.mutateAsync({
          id: address.id,
          ...values,
        });
      } else {
        await createAddressMutation.mutateAsync(values);
      }

      onSuccess?.();
    } catch (error) {
      applyServerFieldErrors(error, setError);
    }
  });

  const isLoading = isSubmitting || activeMutation.isPending;
  const formError = activeMutation.isError
    ? getFormErrorMessage(
        activeMutation.error,
        isEditing
          ? "Unable to update your address. Please try again."
          : "Unable to save your address. Please try again.",
      )
    : undefined;
  const successMessage = activeMutation.isSuccess
    ? isEditing
      ? ADDRESS_BOOK_LABELS.addressUpdated
      : ADDRESS_BOOK_LABELS.addressCreated
    : undefined;

  return (
    <form
      id={formId}
      onSubmit={onSubmit}
      noValidate
      className={cn("space-y-6", className)}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <AddressFormField
          label={ADDRESS_BOOK_LABELS.firstName}
          autoComplete="given-name"
          disabled={isLoading}
          error={errors.firstName?.message}
          {...register("firstName")}
        />

        <AddressFormField
          label={ADDRESS_BOOK_LABELS.lastName}
          autoComplete="family-name"
          disabled={isLoading}
          error={errors.lastName?.message}
          {...register("lastName")}
        />

        <AddressFormField
          label={ADDRESS_BOOK_LABELS.phone}
          type="tel"
          autoComplete="tel"
          disabled={isLoading}
          error={errors.phone?.message}
          {...register("phone")}
        />

        <div className="space-y-2">
          <Label htmlFor={`${formId}-label`}>{ADDRESS_BOOK_LABELS.label}</Label>
          <select
            id={`${formId}-label`}
            disabled={isLoading}
            aria-invalid={Boolean(errors.label)}
            aria-describedby={
              errors.label ? `${formId}-label-error` : undefined
            }
            className="border-input bg-background focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 flex h-9 w-full rounded-lg border px-3 py-2 text-sm shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-3 disabled:cursor-not-allowed disabled:opacity-50"
            {...register("label")}
          >
            {ADDRESS_LABEL_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {errors.label?.message ? (
            <p
              id={`${formId}-label-error`}
              className="text-destructive text-sm"
              role="alert"
            >
              {errors.label.message}
            </p>
          ) : null}
        </div>

        <AddressFormField
          label={ADDRESS_BOOK_LABELS.street}
          autoComplete="address-line1"
          disabled={isLoading}
          error={errors.street?.message}
          containerClassName="sm:col-span-2"
          {...register("street")}
        />

        <AddressFormField
          label={ADDRESS_BOOK_LABELS.building}
          autoComplete="address-line2"
          disabled={isLoading}
          error={errors.building?.message}
          {...register("building")}
        />

        <AddressFormField
          label={ADDRESS_BOOK_LABELS.apartment}
          autoComplete="address-line3"
          disabled={isLoading}
          error={errors.apartment?.message}
          {...register("apartment")}
        />

        <AddressFormField
          label={ADDRESS_BOOK_LABELS.city}
          autoComplete="address-level2"
          disabled={isLoading}
          error={errors.city?.message}
          {...register("city")}
        />

        <AddressFormField
          label={ADDRESS_BOOK_LABELS.state}
          autoComplete="address-level1"
          disabled={isLoading}
          error={errors.state?.message}
          {...register("state")}
        />

        <AddressFormField
          label={ADDRESS_BOOK_LABELS.postalCode}
          autoComplete="postal-code"
          disabled={isLoading}
          error={errors.postalCode?.message}
          {...register("postalCode")}
        />

        <AddressFormField
          label={ADDRESS_BOOK_LABELS.country}
          autoComplete="country-name"
          disabled={isLoading}
          error={errors.country?.message}
          containerClassName="sm:col-span-2"
          {...register("country")}
        />
      </div>

      <AuthFormMessage id={`${formId}-error`} message={formError} />
      <AuthFormMessage
        id={`${formId}-success`}
        message={successMessage}
        variant="success"
      />

      {hideActions ? null : (
        <div className="flex flex-wrap gap-3">
          <Button
            type="submit"
            disabled={isLoading || (!isDirty && !activeMutation.isPending)}
          >
            {isLoading
              ? ADDRESS_BOOK_LABELS.savingAddress
              : ADDRESS_BOOK_LABELS.saveAddress}
          </Button>
          {onCancel ? (
            <Button
              type="button"
              variant="outline"
              disabled={isLoading}
              onClick={onCancel}
            >
              {ADDRESS_BOOK_LABELS.cancel}
            </Button>
          ) : null}
        </div>
      )}
    </form>
  );
}

export { AddressForm };
