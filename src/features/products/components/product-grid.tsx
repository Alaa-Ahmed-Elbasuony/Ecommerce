import { type ReactNode } from "react";

import { cn } from "@/lib/utils";

type ProductGridProps = {
  children: ReactNode;
  className?: string;
  "aria-label"?: string;
};

function ProductGrid({
  children,
  className,
  "aria-label": ariaLabel = "Product list",
}: ProductGridProps) {
  return (
    <ul
      data-slot="product-grid"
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

type ProductGridItemProps = {
  children: ReactNode;
  className?: string;
};

function ProductGridItem({ children, className }: ProductGridItemProps) {
  return <li className={cn("min-w-0", className)}>{children}</li>;
}

export { ProductGrid, ProductGridItem };
