import type { Metadata } from "next";

import { AppContainer } from "@/components/layout/app-container";
import { OrderSuccessContent } from "@/features/checkout/components/order-success-content";
import { createPageMetadata } from "@/shared/seo/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Order Confirmed",
  description: "Your order has been placed successfully.",
  path: "/checkout/success",
  indexing: "noindex",
});

export default function CheckoutSuccessPage() {
  return (
    <AppContainer as="section" className="flex flex-col gap-8 py-16">
      <OrderSuccessContent />
    </AppContainer>
  );
}
