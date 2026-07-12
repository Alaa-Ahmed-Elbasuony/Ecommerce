import type { Metadata } from "next";

import { AppContainer } from "@/components/layout/app-container";
import { SectionHeading } from "@/components/ui/section-heading";
import { CartPageContent } from "@/features/cart/components/cart-page-content";
import { CART_LABELS } from "@/features/cart/constants";
import { createCartMetadata } from "@/shared/seo/metadata";

export const metadata: Metadata = createCartMetadata();

export default function CartPage() {
  return (
    <AppContainer as="section" className="flex flex-col gap-8 py-16">
      <SectionHeading
        as="h1"
        eyebrow="Your bag"
        title={CART_LABELS.pageTitle}
        description={CART_LABELS.pageDescription}
      />
      <CartPageContent />
    </AppContainer>
  );
}
