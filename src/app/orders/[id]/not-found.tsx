import type { Metadata } from "next";
import Link from "next/link";
import { PackageSearch } from "lucide-react";

import { AppContainer } from "@/components/layout/app-container";
import { buttonVariants } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { ORDERS_LABELS, ORDERS_ROUTES } from "@/features/orders/constants";
import { cn } from "@/lib/utils";
import { createOrderNotFoundMetadata } from "@/shared/seo/metadata";

export const metadata: Metadata = createOrderNotFoundMetadata();

export default function OrderNotFoundPage() {
  return (
    <AppContainer as="section" className="py-16">
      <EmptyState
        icon={<PackageSearch className="size-5" />}
        title={ORDERS_LABELS.notFoundTitle}
        description={ORDERS_LABELS.notFoundDescription}
        action={
          <Link
            href={ORDERS_ROUTES.list}
            className={cn(buttonVariants({ variant: "default" }))}
          >
            {ORDERS_LABELS.backToOrders}
          </Link>
        }
      />
    </AppContainer>
  );
}
