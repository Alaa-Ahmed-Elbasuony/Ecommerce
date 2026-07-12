"use client";

import { type InputHTMLAttributes, useId } from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AuthFormMessage } from "@/features/auth/components/auth-form-message";
import { cn } from "@/lib/utils";

type AuthFormFieldProps = {
  label: string;
  error?: string;
  description?: string;
  containerClassName?: string;
} & InputHTMLAttributes<HTMLInputElement>;

function AuthFormField({
  label,
  error,
  description,
  id,
  className,
  containerClassName,
  ...props
}: AuthFormFieldProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const descriptionId = description ? `${fieldId}-description` : undefined;
  const errorId = error ? `${fieldId}-error` : undefined;
  const describedBy = [descriptionId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={cn("space-y-2", containerClassName)}>
      <Label htmlFor={fieldId}>{label}</Label>
      <Input
        id={fieldId}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
        className={className}
        {...props}
      />
      {description ? (
        <p id={descriptionId} className="text-muted-foreground text-xs">
          {description}
        </p>
      ) : null}
      <AuthFormMessage id={errorId ?? `${fieldId}-error`} message={error} />
    </div>
  );
}

export { AuthFormField };
