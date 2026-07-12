"use client";

import { type InputHTMLAttributes, useId } from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

type CheckoutFormFieldProps = {
  label: string;
  error?: string;
  description?: string;
  containerClassName?: string;
  required?: boolean;
} & InputHTMLAttributes<HTMLInputElement>;

function CheckoutFormField({
  label,
  error,
  description,
  id,
  className,
  containerClassName,
  required = false,
  ...props
}: CheckoutFormFieldProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const descriptionId = description ? `${fieldId}-description` : undefined;
  const errorId = error ? `${fieldId}-error` : undefined;
  const describedBy =
    [descriptionId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={cn("space-y-2", containerClassName)}>
      <Label htmlFor={fieldId}>
        {label}
        {required ? (
          <span className="text-destructive ml-0.5" aria-hidden="true">
            *
          </span>
        ) : null}
      </Label>
      <Input
        id={fieldId}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
        aria-required={required}
        className={cn(
          "h-11 rounded-xl transition-shadow duration-200 focus-visible:ring-2",
          className,
        )}
        {...props}
      />
      {description ? (
        <p id={descriptionId} className="text-muted-foreground text-xs">
          {description}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} className="text-destructive text-sm" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export { CheckoutFormField };
