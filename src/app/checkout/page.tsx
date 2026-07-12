import type { Metadata } from "next";

import { AppContainer } from "@/components/layout/app-container";
import { SectionHeading } from "@/components/ui/section-heading";
import { CheckoutPageContent } from "@/features/checkout/components/checkout-page-content";
import { CHECKOUT_LABELS } from "@/features/checkout/constants";
import { createCheckoutMetadata } from "@/shared/seo/metadata";

export const metadata: Metadata = createCheckoutMetadata();

export default function CheckoutPage() {
  return (
    <AppContainer as="section" className="flex flex-col gap-8 py-16">
      <SectionHeading
        as="h1"
        eyebrow="Secure checkout"
        title={CHECKOUT_LABELS.pageTitle}
        description={CHECKOUT_LABELS.pageDescription}
      />
      <CheckoutPageContent />
    </AppContainer>
  );
}
