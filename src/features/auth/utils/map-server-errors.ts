import type { FieldValues, Path, UseFormSetError } from "react-hook-form";

import { isValidationError } from "@/shared/api/errors";

export function applyServerFieldErrors<TFieldValues extends FieldValues>(
  error: unknown,
  setError: UseFormSetError<TFieldValues>,
) {
  if (!isValidationError(error) || !error.fieldErrors) {
    return;
  }

  for (const [field, messages] of Object.entries(error.fieldErrors)) {
    const message = messages[0];

    if (!message) {
      continue;
    }

    setError(field as Path<TFieldValues>, {
      type: "server",
      message,
    });
  }
}

export function getFormErrorMessage(error: unknown, fallback: string): string {
  if (error instanceof Error) {
    return error.message;
  }

  return fallback;
}
