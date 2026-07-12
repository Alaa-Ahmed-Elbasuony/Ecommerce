import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type CheckoutLayoutProps = {
  children: ReactNode;
  sidebar: ReactNode;
  mobileSummary?: ReactNode;
  className?: string;
};

function CheckoutLayout({
  children,
  sidebar,
  mobileSummary,
  className,
}: CheckoutLayoutProps) {
  return (
    <div
      data-slot="checkout-layout"
      className={cn("grid gap-6 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-10", className)}
    >
      {mobileSummary ? (
        <div className="lg:hidden">{mobileSummary}</div>
      ) : null}

      <div className="min-w-0 space-y-6 pb-28 lg:pb-0">{children}</div>

      <div className="hidden lg:block">
        <div className="sticky top-24">{sidebar}</div>
      </div>
    </div>
  );
}

export { CheckoutLayout };
