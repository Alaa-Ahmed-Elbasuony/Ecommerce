import Link from "next/link";
import { PackageOpen } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { ORDERS_LABELS } from "@/features/orders/constants";
import { PRODUCT_ROUTES } from "@/features/products/constants";
import { cn } from "@/lib/utils";

function EmptyOrdersState() {
  return (
    <EmptyState
      icon={<PackageOpen className="size-5" />}
      title={ORDERS_LABELS.emptyTitle}
      description={ORDERS_LABELS.emptyDescription}
      action={
        <Link
          href={PRODUCT_ROUTES.list}
          className={cn(buttonVariants({ variant: "default" }))}
        >
          {ORDERS_LABELS.continueShopping}
        </Link>
      }
    />
  );
}

export { EmptyOrdersState };
