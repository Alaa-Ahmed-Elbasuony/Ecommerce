import Link from "next/link";
import { ShoppingCart } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { CART_LABELS } from "@/features/cart/constants";
import { PRODUCT_ROUTES } from "@/features/products/constants";
import { cn } from "@/lib/utils";

function EmptyCart() {
  return (
    <EmptyState
      icon={<ShoppingCart className="size-5" />}
      title={CART_LABELS.emptyTitle}
      description={CART_LABELS.emptyDescription}
      action={
        <Link
          href={PRODUCT_ROUTES.list}
          className={cn(buttonVariants({ variant: "default" }))}
        >
          {CART_LABELS.continueShopping}
        </Link>
      }
    />
  );
}

export { EmptyCart };
