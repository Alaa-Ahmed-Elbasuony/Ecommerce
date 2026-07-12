import { type ReactNode } from "react";

import { cn } from "@/lib/utils";

type AppContainerProps = {
  children: ReactNode;
  className?: string;
  size?: "narrow" | "content" | "wide" | "full";
  as?: "div" | "section" | "main";
};

const sizeClasses = {
  narrow: "max-w-3xl",
  content: "max-w-7xl",
  wide: "max-w-[var(--container-wide)]",
  full: "max-w-full",
} as const;

function AppContainer({
  children,
  className,
  size = "content",
  as: Component = "div",
}: AppContainerProps) {
  return (
    <Component
      data-slot="app-container"
      className={cn(
        "mx-auto w-full px-4 sm:px-6 lg:px-8",
        sizeClasses[size],
        className,
      )}
    >
      {children}
    </Component>
  );
}

export { AppContainer };
