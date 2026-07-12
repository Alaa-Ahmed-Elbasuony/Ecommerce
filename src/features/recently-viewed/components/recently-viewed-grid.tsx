import { type ReactNode } from "react";

import { cn } from "@/lib/utils";

type RecentlyViewedGridProps = {
  children: ReactNode;
  className?: string;
};

function RecentlyViewedGrid({ children, className }: RecentlyViewedGridProps) {
  return (
    <ul
      data-slot="recently-viewed-grid"
      aria-label="Recently viewed products"
      className={cn(
        "grid list-none gap-4 sm:grid-cols-2 lg:grid-cols-3",
        className,
      )}
    >
      {children}
    </ul>
  );
}

type RecentlyViewedGridItemProps = {
  children: ReactNode;
  className?: string;
};

function RecentlyViewedGridItem({
  children,
  className,
}: RecentlyViewedGridItemProps) {
  return <li className={cn("min-w-0", className)}>{children}</li>;
}

export { RecentlyViewedGrid, RecentlyViewedGridItem };
