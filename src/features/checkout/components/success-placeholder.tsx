import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { CHECKOUT_LABELS } from "@/features/checkout/constants";
import { PRODUCT_ROUTES } from "@/features/products/constants";
import { CART_ROUTES } from "@/features/cart/constants";
import type { PlaceOrderResult } from "@/features/checkout/types";
import { cn } from "@/lib/utils";

type SuccessPlaceholderProps = {
  result: PlaceOrderResult;
};

function SuccessPlaceholder({ result }: SuccessPlaceholderProps) {
  return (
    <EmptyState
      icon={<CheckCircle2 className="size-5" />}
      title={CHECKOUT_LABELS.successTitle}
      description={`${CHECKOUT_LABELS.successDescription} Order ID: ${result.orderId}.`}
      action={
        <div className="flex flex-col gap-2 sm:flex-row">
          <Link
            href={PRODUCT_ROUTES.list}
            className={cn(buttonVariants({ variant: "default" }))}
          >
            {CHECKOUT_LABELS.continueShopping}
          </Link>
          <Link
            href={CART_ROUTES.list}
            className={cn(buttonVariants({ variant: "outline" }))}
          >
            {CHECKOUT_LABELS.backToCart}
          </Link>
        </div>
      }
    />
  );
}

export { SuccessPlaceholder };
