import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CartTotals } from "@/features/cart/components/cart-totals";
import { CouponForm } from "@/features/cart/components/coupon-form";
import { CART_LABELS } from "@/features/cart/constants";
import type { Cart } from "@/features/cart/types";
import { CHECKOUT_ROUTES } from "@/features/checkout/constants";
import { cn } from "@/lib/utils";

type CartSummaryProps = {
  cart: Cart;
  className?: string;
  showCheckoutAction?: boolean;
};

function CartSummary({
  cart,
  className,
  showCheckoutAction = true,
}: CartSummaryProps) {
  return (
    <Card data-slot="cart-summary" className={cn(className)}>
      <CardHeader>
        <CardTitle className="text-lg">Order summary</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <CouponForm />
        <CartTotals cart={cart} />
        {showCheckoutAction ? (
          <Link
            href={CHECKOUT_ROUTES.checkout}
            className={cn(buttonVariants({ variant: "default" }), "w-full")}
          >
            {CART_LABELS.proceedToCheckout}
          </Link>
        ) : null}
      </CardContent>
    </Card>
  );
}

export { CartSummary };
