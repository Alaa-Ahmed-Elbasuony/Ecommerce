import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type CheckoutLayoutProps = {
  children: ReactNode;
  sidebar: ReactNode;
  className?: string;
};

function CheckoutLayout({ children, sidebar, className }: CheckoutLayoutProps) {
  return (
    <div
      data-slot="checkout-layout"
      className={cn("grid gap-8 lg:grid-cols-[1fr_360px]", className)}
    >
      <div className="space-y-6">{children}</div>
      <div className="lg:sticky lg:top-24 lg:self-start">{sidebar}</div>
    </div>
  );
}

export { CheckoutLayout };
