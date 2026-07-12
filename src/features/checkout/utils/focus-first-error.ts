import type { FieldErrors, FieldValues } from "react-hook-form";

function flattenFieldErrors(
  errors: FieldErrors<FieldValues>,
  prefix = "",
): Array<{ name: string; message: string }> {
  const result: Array<{ name: string; message: string }> = [];

  for (const [key, value] of Object.entries(errors)) {
    const fieldName = prefix ? `${prefix}.${key}` : key;

    if (!value) {
      continue;
    }

    if ("message" in value && typeof value.message === "string") {
      result.push({ name: fieldName, message: value.message });
      continue;
    }

    if (typeof value === "object") {
      result.push(
        ...flattenFieldErrors(value as FieldErrors<FieldValues>, fieldName),
      );
    }
  }

  return result;
}

export function focusFirstInvalidField(errors: FieldErrors<FieldValues>): void {
  const flattened = flattenFieldErrors(errors);
  const firstError = flattened[0];

  if (!firstError) {
    return;
  }

  const element = document.querySelector<HTMLElement>(
    `[name="${firstError.name}"]`,
  );

  if (element) {
    element.focus();
    element.scrollIntoView({ behavior: "smooth", block: "center" });
  }
}
