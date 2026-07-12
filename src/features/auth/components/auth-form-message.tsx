import { type ReactNode } from "react";

import { cn } from "@/lib/utils";

type AuthFormMessageProps = {
  id: string;
  message?: string;
  variant?: "error" | "success";
  className?: string;
};

function AuthFormMessage({
  id,
  message,
  variant = "error",
  className,
}: AuthFormMessageProps) {
  if (!message) {
    return null;
  }

  return (
    <p
      id={id}
      role={variant === "error" ? "alert" : "status"}
      aria-live="polite"
      className={cn(
        "text-sm",
        variant === "error" ? "text-destructive" : "text-foreground",
        className,
      )}
    >
      {message}
    </p>
  );
}

type AuthFormFooterProps = {
  children: ReactNode;
};

function AuthFormFooter({ children }: AuthFormFooterProps) {
  return <div className="flex flex-col gap-3">{children}</div>;
}

export { AuthFormFooter, AuthFormMessage };
