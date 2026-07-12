import { type ReactNode } from "react";

import { cn } from "@/lib/utils";

type CategoryGridProps = {
  children: ReactNode;
  className?: string;
  "aria-label"?: string;
};

function CategoryGrid({
  children,
  className,
  "aria-label": ariaLabel = "Category list",
}: CategoryGridProps) {
  return (
    <ul
      data-slot="category-grid"
      aria-label={ariaLabel}
      className={cn(
        "grid list-none gap-4 sm:grid-cols-2 lg:grid-cols-3",
        className,
      )}
    >
      {children}
    </ul>
  );
}

type CategoryGridItemProps = {
  children: ReactNode;
  className?: string;
};

function CategoryGridItem({ children, className }: CategoryGridItemProps) {
  return <li className={cn("min-w-0", className)}>{children}</li>;
}

export { CategoryGrid, CategoryGridItem };
