import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { BillingAddressCard } from "@/features/orders/components/billing-address-card";
import { OrderDetailsHeader } from "@/features/orders/components/order-details-header";
import { OrderItems } from "@/features/orders/components/order-items";
import { OrderSummary } from "@/features/orders/components/order-summary";
import { OrderTimeline } from "@/features/orders/components/order-timeline";
import { PaymentSummaryCard } from "@/features/orders/components/payment-summary-card";
import { ShippingAddressCard } from "@/features/orders/components/shipping-address-card";
import { ORDERS_LABELS, ORDERS_ROUTES } from "@/features/orders/constants";
import type { Order } from "@/features/orders/types";
import { cn } from "@/lib/utils";

type OrderDetailViewProps = {
  order: Order;
  className?: string;
};

function OrderDetailView({ order, className }: OrderDetailViewProps) {
  return (
    <div
      data-slot="order-detail-view"
      className={cn("flex flex-col gap-8", className)}
    >
      <Link
        href={ORDERS_ROUTES.list}
        className={buttonVariants({ variant: "ghost", size: "sm" })}
      >
        <ArrowLeft className="size-4" />
        {ORDERS_LABELS.backToOrders}
      </Link>

      <OrderDetailsHeader order={order} />

      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        <div className="space-y-8">
          <OrderTimeline events={order.timeline} />
          <Separator />
          <OrderItems order={order} />
        </div>

        <aside className="space-y-4">
          <OrderSummary order={order} />
          <ShippingAddressCard address={order.shippingAddress} />
          <BillingAddressCard address={order.billingAddress} />
          <PaymentSummaryCard payment={order.payment} />
        </aside>
      </div>
    </div>
  );
}

export { OrderDetailView };
